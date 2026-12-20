// Faithful 1977 Crowther & Woods 350-point Colossal Cave Adventure Engine
// Ported from the canonical PDP-10 Fortran / advent.dat 350-point rules.
// Emits structured output tokens so the UI can render English (1977 original),
// Chinese (中文精译), or Bilingual (中英对照) seamlessly — even retroactively!

import { ADVENT_DATA } from '../data/advent-data.js';
import { SeededRNG } from './rng.js';

const YESNO_ANSWERS = {
  y: true,
  yes: true,
  yeah: true,
  yep: true,
  是: true,
  是的: true,
  要: true,
  好: true,
  好的: true,
  确定: true,
  n: false,
  no: false,
  nope: false,
  否: false,
  不: false,
  不要: false,
  不用: false,
  算了: false,
};

// Canonical object IDs from 1977 advent.dat
export const OBJ = {
  KEYS: 1,
  LAMP: 2,
  GRATE: 3,
  CAGE: 4,
  ROD: 5,
  ROD2: 6,
  STEPS: 7,
  BIRD: 8,
  DOOR: 9,
  PILLOW: 10,
  SNAKE: 11,
  FISSURE: 12,
  TABLET: 13,
  CLAM: 14,
  OYSTER: 15,
  MAGAZINE: 16,
  DWARF: 17,
  KNIFE: 18,
  FOOD: 19,
  BOTTLE: 20,
  WATER: 21,
  OIL: 22,
  MIRROR: 23,
  PLANT: 24,
  PLANT2: 25,
  STALACTITE: 26,
  SHADOW: 27,
  AXE: 28,
  DRAWINGS: 29,
  PIRATE: 30,
  DRAGON: 31,
  CHASM: 32,
  TROLL: 33,
  TROLL2: 34,
  BEAR: 35,
  MESSAGE: 36,
  VOLCANO: 37,
  MACHINE: 38,
  BATTERIES: 39,
  CARPET: 40,
  GOLD: 50,
  DIAMONDS: 51,
  SILVER: 52,
  JEWELRY: 53,
  COINS: 54,
  CHEST: 55,
  EGGS: 56,
  TRIDENT: 57,
  VASE: 58,
  EMERALD: 59,
  PLATINUM: 60,
  PEARL: 61,
  RUG: 62,
  SPICES: 63,
  CHAIN: 64,
};

function isAboveground(roomId) {
  return roomId >= 1 && roomId <= 8;
}

function isBeforeHallOfMists(roomId) {
  return roomId < 15;
}

function isAfterHallOfMists(roomId) {
  return roomId >= 15;
}

export class AdventureGame {
  constructor(seed = Date.now()) {
    this.rng = new SeededRNG(seed);
    this._initStaticTables();
    this.reset(seed);
  }

  _initStaticTables() {
    this.rooms = {};
    for (const [idStr, r] of Object.entries(ADVENT_DATA.rooms)) {
      const n = Number(idStr);
      const isForced = r.moves.length > 0 && r.moves[0].isForced;
      this.rooms[n] = {
        ...r,
        n,
        isForced,
        isDark: !r.isLight,
      };
    }

    // Build vocabulary lookup in ascending numeric key order (matches advent.dat)
    this.vocabById = {};
    this.vocabByText = {};
    const sortedKeys = Object.keys(ADVENT_DATA.vocabulary)
      .map(Number)
      .sort((a, b) => a - b);

    for (const n of sortedKeys) {
      const entry = ADVENT_DATA.vocabulary[String(n)];
      const wordObj = {
        n: entry.n,
        kind: entry.kind,
        words: [...entry.words],
        canonical: entry.words[0],
        defaultMessage: entry.defaultMessage,
      };
      this.vocabById[n] = wordObj;
      for (const w of entry.words) {
        if (!(w in this.vocabByText)) {
          this.vocabByText[w] = { ...wordObj, text: w };
        }
      }
    }
    // 1977 PDP-10 5-character truncation support (e.g. "inven" -> "inventory")
    for (const [w, entry] of Object.entries({ ...this.vocabByText })) {
      if (w.length > 5) {
        const prefix = w.slice(0, 5);
        if (!(prefix in this.vocabByText)) {
          this.vocabByText[prefix] = entry;
        }
      }
    }
    // Classic convenience shorthands
    this.vocabByText['i'] = this.vocabByText['inventory'];
    this.vocabByText['inv'] = this.vocabByText['inventory'];
    this.vocabByText['l'] = this.vocabByText['look'];
    this.vocabByText['x'] = this.vocabByText['look'];
    this.vocabByText['z'] = this.vocabByText['nothing'];
    this.vocabByText['wait'] = this.vocabByText['nothing'];
  }

  reset(seed = Date.now()) {
    this.rng = new SeededRNG(seed);

    // Mutable room state
    this.roomTimesDescribed = {};
    for (const n of Object.keys(this.rooms)) {
      this.roomTimesDescribed[Number(n)] = 0;
    }

    // Mutable object state
    this.objects = {};
    this.objectList = [];
    const objKeys = Object.keys(ADVENT_DATA.objects)
      .map(Number)
      .sort((a, b) => a - b);
    for (const n of objKeys) {
      const src = ADVENT_DATA.objects[String(n)];
      const obj = {
        n,
        names: [...src.names],
        isFixed: src.isFixed,
        isTreasure: src.isTreasure,
        inventoryMessage: src.inventoryMessage,
        messages: src.messages,
        startingRooms: [...src.startingRooms],
        rooms: [...src.startingRooms],
        prop: 0,
        isToting: false,
        contents: null, // bottle contents (object id or null)
      };
      this.objects[n] = obj;
      this.objectList.push(obj);
    }

    // Mutable hints state
    this.hints = {};
    for (const [idStr, h] of Object.entries(ADVENT_DATA.hints)) {
      const n = Number(idStr);
      this.hints[n] = {
        ...h,
        n,
        turnCounter: 0,
        used: false,
      };
    }

    // Core 1977 game state variables
    this.lookComplaints = 3;
    this.fullDescriptionPeriod = 5;
    this.fullWests = 0;
    this.dwarfStage = 0; // DFLAG
    this.dwarvesKilled = 0; // DKILL
    this.knifeLocation = null; // KNFLOC (roomId or null)
    this.foobar = -1; // FOOBAR
    this.gaveUp = false;
    this.treasuresNotFound = 0; // TALLY
    this.impossibleTreasures = 0; // TALLY2
    this.lampTurns = 330;
    this.warnedAboutDimLamp = false;
    this.bonus = 0;
    this.isDead = false;
    this.deaths = 0;
    this.maxDeaths = 3;
    this.turns = 0;

    this.clock1 = 30;
    this.clock2 = 50;
    this.isClosing = false;
    this.panic = false;
    this.isClosed = false;
    this.isDone = false;
    this.couldFallInPit = false;

    this.loc = 1;
    this.oldloc = 1;
    this.oldloc2 = 1;
    this.chestRoom = 114;

    this.dwarves = [];
    this.pirate = null;

    // Pending yes/no question state (serializable!)
    this.pendingYesNo = null; // { kind: string, casual: boolean, hintId?: number }

    // Discovery & map topology tracking (for modern side-panel)
    this.discoveredRooms = new Set();
    this.discoveredEdges = {}; // key "from->to" => { from, to, verb }
    this.lastMoveVerb = null;

    // Turn output buffer (array of structured tokens)
    this._tokens = [];
  }

  start() {
    this._tokens = [];
    this.objects[OBJ.BOTTLE].contents = OBJ.WATER;
    this._askYesNo(65, 'start_instructions', false);
    return this._flushTokens();
  }

  // ---- Structured output helpers ----

  _emit(token) {
    this._tokens.push(token);
  }

  _emitMessage(id) {
    if (ADVENT_DATA.messages[String(id)] !== undefined) {
      this._emit({ kind: 'message', id });
    }
  }

  _emitObjectDesc(objId, prop) {
    const obj = this.objects[objId];
    if (obj && obj.messages[String(prop)]) {
      this._emit({ kind: 'object_desc', objId, prop });
    }
  }

  _flushTokens() {
    const out = this._tokens;
    this._tokens = [];
    return out;
  }

  _askYesNo(msgId, callbackKind, casual = false, extra = {}) {
    this._emitMessage(msgId);
    this.pendingYesNo = { kind: callbackKind, casual, ...extra };
  }

  // ---- Query helpers ----

  get isDark() {
    const lamp = this.objects[OBJ.LAMP];
    if (this.isHere(lamp) && lamp.prop) return false;
    return this.rooms[this.loc].isDark;
  }

  get inventory() {
    return this.objectList.filter((o) => o.isToting);
  }

  get treasures() {
    return this.objectList.filter((o) => o.isTreasure);
  }

  get isFinished() {
    return (this.isDead || this.isDone) && !this.pendingYesNo;
  }

  objectsAt(roomId) {
    return this.objectList.filter((o) => o.rooms.includes(roomId));
  }

  get objectsHere() {
    return this.objectsAt(this.loc);
  }

  isAt(obj, roomId) {
    return obj.rooms.includes(roomId);
  }

  isHere(obj) {
    if (!obj) return false;
    return obj.isToting || obj.rooms.includes(this.loc);
  }

  _carry(obj) {
    obj.rooms = [];
    obj.isToting = true;
  }

  _drop(obj, roomId) {
    obj.rooms = [roomId];
    obj.isToting = false;
  }

  _hide(obj) {
    obj.rooms = [];
    obj.isToting = false;
  }

  _destroy(obj) {
    this._hide(obj);
  }

  _recordDiscovery(fromRoom, toRoom, verbText) {
    if (toRoom > 0 && !this.rooms[toRoom].isForced) {
      this.discoveredRooms.add(toRoom);
    }
    if (
      fromRoom > 0 &&
      toRoom > 0 &&
      fromRoom !== toRoom &&
      !this.rooms[fromRoom].isForced &&
      !this.rooms[toRoom].isForced
    ) {
      const key = `${fromRoom}->${toRoom}`;
      if (!this.discoveredEdges[key]) {
        this.discoveredEdges[key] = {
          from: fromRoom,
          to: toRoom,
          verb: verbText || '',
        };
      }
    }
  }

  // ---- Startup phase 2 ----

  _start2(yes) {
    if (yes) {
      this._emitMessage(1);
      this.hints[3].used = true;
      this.lampTurns = 1000;
    }

    this.oldloc2 = this.oldloc = this.loc = 1;
    this.discoveredRooms.add(1);

    this.dwarves = [19, 27, 33, 44, 64].map((r) => ({
      isDwarf: true,
      isPirate: false,
      room: r,
      oldRoom: r,
      hasSeenAdventurer: false,
    }));
    this.pirate = {
      isDwarf: false,
      isPirate: true,
      room: this.chestRoom,
      oldRoom: this.chestRoom,
      hasSeenAdventurer: false,
    };

    const treasures = this.treasures;
    this.treasuresNotFound = treasures.length;
    for (const t of treasures) {
      t.prop = -1;
    }

    this._describeLocation();
  }

  // ---- Main command entry point ----

  /**
   * Execute a tokenized command (array of lowercase canonical English words,
   * or a single yes/no word when pendingYesNo is active).
   * Returns an array of structured output tokens.
   */
  doCommand(words) {
    this._tokens = [];
    this._doCommand(words);
    return this._flushTokens();
  }

  _doCommand(words) {
    if (!words || words.length === 0) {
      return;
    }

    if (this.pendingYesNo !== null) {
      const raw = String(words[0]).toLowerCase();
      const answer = Object.prototype.hasOwnProperty.call(YESNO_ANSWERS, raw)
        ? YESNO_ANSWERS[raw]
        : null;
      if (answer === null) {
        if (this.pendingYesNo.casual) {
          this.pendingYesNo = null;
          // Fall through to execute the player's actual command
        } else {
          this._emit({ kind: 'dynamic', key: 'answer_question' });
          return;
        }
      } else {
        const pending = this.pendingYesNo;
        this.pendingYesNo = null;
        this._handleYesNo(pending, answer);
        return;
      }
    }

    if (this.isDead) {
      this._emit({ kind: 'dynamic', key: 'you_are_dead' });
      return;
    }
    if (this.isDone) {
      return;
    }

    // #2608 Turn bookkeeping & closing clocks
    this.turns += 1;
    if (this.treasuresNotFound === 0 && this.loc >= 15 && this.loc !== 33) {
      this.clock1 -= 1;
      if (this.clock1 === 0) {
        this._startClosingCave();
      }
    }
    if (this.clock1 < 0) {
      this.clock2 -= 1;
      if (this.clock2 === 0) {
        this._closeCave();
        return;
      }
    }

    // Lamp battery clock
    const lamp = this.objects[OBJ.LAMP];
    const batteries = this.objects[OBJ.BATTERIES];

    if (lamp.prop === 1) {
      this.lampTurns -= 1;
    }

    if (
      this.lampTurns <= 30 &&
      this.isHere(batteries) &&
      batteries.prop === 0 &&
      this.isHere(lamp)
    ) {
      // #12000 Auto-replace fresh batteries
      this._emitMessage(188);
      batteries.prop = 1;
      if (batteries.isToting) {
        this._drop(batteries, this.loc);
      }
      this.lampTurns += 2500;
      this.warnedAboutDimLamp = false;
    } else if (this.lampTurns === 0) {
      // #12400 Lamp runs out
      this.lampTurns = -1;
      lamp.prop = 0;
      if (this.isHere(lamp)) {
        this._emitMessage(184);
      }
    } else if (this.lampTurns < 0 && isAboveground(this.loc)) {
      // #12600 Stranded aboveground with dead lamp
      this._emitMessage(185);
      this.gaveUp = true;
      this._scoreAndExit();
      return;
    } else if (
      this.lampTurns <= 30 &&
      !this.warnedAboutDimLamp &&
      this.isHere(lamp)
    ) {
      // #12200 Dim lamp warnings
      this.warnedAboutDimLamp = true;
      if (batteries.prop === 1) {
        this._emitMessage(189);
      } else if (batteries.rooms.length === 0 && !batteries.isToting) {
        this._emitMessage(183);
      } else {
        this._emitMessage(187);
      }
    }

    this._dispatchCommand(words);
  }

  _handleYesNo(pending, yes) {
    switch (pending.kind) {
      case 'start_instructions':
        this._start2(yes);
        break;
      case 'hint': {
        const hint = this.hints[pending.hintId];
        if (yes) {
          this._emitMessage(hint.message);
          hint.used = true;
        } else {
          this._emitMessage(54);
        }
        break;
      }
      case 'die_reincarnate': {
        if (yes) {
          this._emitMessage(80 + this.deaths * 2);
          if (this.deaths < this.maxDeaths) {
            const bottle = this.objects[OBJ.BOTTLE];
            if (bottle.contents !== null) {
              this._hide(this.objects[bottle.contents]);
            }
            this.isDead = false;
            const lamp = this.objects[OBJ.LAMP];
            if (lamp.isToting) {
              lamp.prop = 0;
            }
            for (const obj of [...this.inventory]) {
              if (obj.n === OBJ.LAMP) {
                this._drop(obj, 1);
              } else {
                this._drop(obj, this.oldloc2);
              }
            }
            this.loc = 3;
            this._describeLocation();
            return;
          }
        } else {
          this._emitMessage(54);
        }
        this._scoreAndExit();
        break;
      }
      case 'kill_dragon': {
        const dragon = this.objects[OBJ.DRAGON];
        const rug = this.objects[OBJ.RUG];
        this._emitObjectDesc(OBJ.DRAGON, 1);
        dragon.prop = 2;
        dragon.isFixed = true;
        const oldroom1 = dragon.rooms[0];
        const oldroom2 = dragon.rooms[1];
        const newroom = Math.floor((oldroom1 + oldroom2) / 2);
        this._drop(dragon, newroom);
        rug.prop = 0;
        rug.isFixed = false;
        this._drop(rug, newroom);
        for (const oldr of [oldroom1, oldroom2]) {
          for (const o of this.objectsAt(oldr)) {
            this._drop(o, newroom);
          }
        }
        this._moveTo(newroom);
        break;
      }
      case 'quit':
      case 'score_quit': {
        this._emitMessage(54);
        if (yes) {
          this.gaveUp = true;
          this._scoreAndExit();
        }
        break;
      }
      case 'oyster_clue': {
        if (yes) {
          this.hints[2].used = true;
          this._emitMessage(193);
        } else {
          this._emitMessage(54);
        }
        break;
      }
    }
  }

  _dispatchCommand(words) {
    if (words.length < 1 || words.length > 2) {
      return this._dontUnderstand();
    }

    const resolved = words.map((w) => this.vocabByText[String(w).toLowerCase()] || null);
    if (resolved.includes(null)) {
      return this._dontUnderstand();
    }

    let word1 = resolved[0];
    let word2 = resolved.length === 2 ? resolved[1] : null;

    const eq = (w, text) => w && w.words.includes(text);

    if (eq(word1, 'enter') && (eq(word2, 'stream') || eq(word2, 'water'))) {
      if (this.rooms[this.loc].liquid === OBJ.WATER) {
        this._emitMessage(70);
      } else {
        this._emitMessage(43);
      }
      return this._finishTurn();
    }

    if ((eq(word1, 'enter') || eq(word1, 'walk')) && word2) {
      word1 = word2;
      word2 = null;
    }

    if (
      (eq(word1, 'water') || eq(word1, 'oil')) &&
      (eq(word2, 'plant') || eq(word2, 'door')) &&
      this.isHere(this._referent(word2))
    ) {
      word2 = word1;
      word1 = this.vocabByText['pour'];
    }

    if (eq(word1, 'say')) {
      return word2 ? this._tSay(word1, word2) : this._askVerbWhat(word1);
    }
    if (eq(word2, 'say')) {
      return this._tSay(word2, word1);
    }

    const k1 = word1.kind;
    const k2 = word2 ? word2.kind : null;

    if (k1 === 'travel' && k2 === null) {
      if (word1.text === 'west') {
        this.fullWests += 1;
        if (this.fullWests === 10) {
          this._emitMessage(17);
        }
      }
      this.lastMoveVerb = word1.canonical;
      return this._doMotion(word1);
    }

    if (k1 === 'snappy_comeback' && k2 === null) {
      this._emitMessage(word1.n % 1000);
      return this._finishTurn();
    }

    let verb = null;
    let noun = null;
    if (k1 === 'noun' && k2 === null) {
      noun = word1;
    } else if (k1 === 'verb' && k2 === null) {
      verb = word1;
    } else if (k1 === 'verb' && k2 === 'noun') {
      verb = word1;
      noun = word2;
    } else if (k1 === 'noun' && k2 === 'verb') {
      noun = word1;
      verb = word2;
    } else {
      return this._dontUnderstand();
    }

    let obj = null;
    if (noun) {
      obj = this._referent(noun);
      let objHere = this.isHere(obj);
      if (!objHere) {
        if (obj.n === OBJ.GRATE) {
          if (this.loc === 1 || this.loc === 4 || this.loc === 7) {
            return this._dispatchCommand(['depression']);
          } else if (this.loc > 9 && this.loc < 15) {
            return this._dispatchCommand(['entrance']);
          }
        } else if (eq(noun, 'dwarf')) {
          objHere = this.dwarves.some((d) => d.room === this.loc);
        } else if (
          obj.n === this.objects[OBJ.BOTTLE].contents &&
          this.isHere(this.objects[OBJ.BOTTLE])
        ) {
          objHere = true;
        } else if (obj.n === this.rooms[this.loc].liquid) {
          objHere = true;
        } else if (
          obj.n === OBJ.PLANT &&
          this.isHere(this.objects[OBJ.PLANT2]) &&
          this.objects[OBJ.PLANT2].prop !== 0
        ) {
          obj = this.objects[OBJ.PLANT2];
          objHere = true;
        } else if (obj.n === OBJ.KNIFE && this.knifeLocation === this.loc) {
          this.knifeLocation = null;
          this._emitMessage(116);
          return this._finishTurn();
        } else if (obj.n === OBJ.ROD && this.isHere(this.objects[OBJ.ROD2])) {
          obj = this.objects[OBJ.ROD2];
          objHere = true;
        } else if (verb && (eq(verb, 'find') || eq(verb, 'inventory'))) {
          objHere = true;
        }
      }

      if (!objHere) {
        return this._iSeeNo(noun.text, obj.n);
      }

      if (!verb) {
        this._emit({
          kind: 'dynamic',
          key: 'what_do_with',
          params: { nounText: noun.text, objId: obj.n },
        });
        return this._finishTurn();
      }
    }

    const verbName = verb.canonical;
    if (obj) {
      this._invokeTransitive(verbName, verb, obj);
    } else {
      this._invokeIntransitive(verbName, verb);
    }
  }

  _referent(word) {
    if (word && word.kind === 'noun') {
      return this.objects[word.n % 1000];
    }
    return null;
  }

  _dontUnderstand() {
    const n = this.rng.random();
    if (n < 0.2) {
      this._emitMessage(61);
    } else if (n < 0.36) {
      this._emitMessage(13);
    } else {
      this._emitMessage(60);
    }
    this._finishTurn();
  }

  _iSeeNo(thingText, objId = null) {
    this._emit({
      kind: 'dynamic',
      key: 'see_no',
      params: { thingText, objId },
    });
    this._finishTurn();
  }

  // ---- Movement & Dwarves/Pirate ----

  _moveTo(newloc = null) {
    const loc = this.loc;
    if (newloc === null) newloc = loc;

    if (this.isClosing && isAboveground(newloc)) {
      this._emitMessage(130);
      newloc = loc;
      if (!this.panic) {
        this.clock2 = 15;
        this.panic = true;
      }
    }

    const mustAllowMove =
      newloc === loc ||
      this.rooms[loc].isForced ||
      this.rooms[loc].isForbiddenToPirate;

    const dwarfBlocking = this.dwarves.some(
      (d) => d.oldRoom === newloc && d.hasSeenAdventurer
    );

    if (!mustAllowMove && dwarfBlocking) {
      newloc = loc;
      this._emitMessage(2);
    }

    const prevNonForced = !this.rooms[loc].isForced ? loc : this.oldloc2;
    this.loc = newloc;
    this._recordDiscovery(prevNonForced, newloc, this.lastMoveVerb);

    const roomObj = this.rooms[newloc];
    const isDwarfArea = !roomObj.isForced && !roomObj.isForbiddenToPirate;
    if (isDwarfArea && this.dwarfStage > 0) {
      this._moveDwarves();
    } else {
      if (isDwarfArea && isAfterHallOfMists(newloc)) {
        this.dwarfStage = 1;
      }
      this._describeLocation();
    }
  }

  _dwarfCanMove(move) {
    if (move.action.type !== 'room') return false;
    const roomId = move.action.n;
    const room = this.rooms[roomId];
    return (
      isAfterHallOfMists(roomId) &&
      !room.isForced &&
      !(move.condition[0] === '%' && move.condition[1] === 100) &&
      move.condition[0] !== 'not_dwarf'
    );
  }

  _moveDwarves() {
    // #6000 First dwarf encounter
    if (this.dwarfStage === 1) {
      if (isBeforeHallOfMists(this.loc) || this.rng.random() < 0.95) {
        this._describeLocation();
        return;
      }
      this.dwarfStage = 2;
      for (let i = 0; i < 2; i++) {
        if (this.rng.random() < 0.5 && this.dwarves.length > 0) {
          const doomed = this.rng.choice(this.dwarves);
          this.dwarves = this.dwarves.filter((d) => d !== doomed);
        }
      }
      for (const d of this.dwarves) {
        if (d.room === this.loc) {
          d.room = 18;
          d.oldRoom = 18;
        }
      }
      this._emitMessage(3);
      this._drop(this.objects[OBJ.AXE], this.loc);
      this._describeLocation();
      return;
    }

    // #6010 Move dwarves and pirate
    let dwarfCount = 0;
    let dwarfAttacks = 0;
    let knifeWounds = 0;

    const actors = [...this.dwarves, this.pirate];
    for (const actor of actors) {
      const roomObj = this.rooms[actor.room];
      const locSet = new Set();
      for (const m of roomObj.moves) {
        if (
          this._dwarfCanMove(m) &&
          m.action.n !== actor.oldRoom &&
          m.action.n !== actor.room
        ) {
          locSet.add(m.action.n);
        }
      }
      const locations = Array.from(locSet).sort((a, b) => a - b);
      const newRoom =
        locations.length > 0 ? this.rng.choice(locations) : actor.oldRoom;
      actor.oldRoom = actor.room;
      actor.room = newRoom;

      if (this.loc === actor.room || this.loc === actor.oldRoom) {
        actor.hasSeenAdventurer = true;
      } else if (isBeforeHallOfMists(this.loc)) {
        actor.hasSeenAdventurer = false;
      }

      if (!actor.hasSeenAdventurer) continue;

      actor.room = this.loc;

      if (actor.isDwarf) {
        dwarfCount += 1;
        if (actor.room === actor.oldRoom) {
          dwarfAttacks += 1;
          this.knifeLocation = this.loc;
          if (this.rng.random() < 0.095 * (this.dwarfStage - 2)) {
            knifeWounds += 1;
          }
        }
      } else {
        // The Pirate
        const chest = this.objects[OBJ.CHEST];
        if (this.loc === this.chestRoom || chest.prop >= 0) continue;

        let carriedTreasures = this.treasures.filter((t) => t.isToting);
        if (this.loc === 100 || this.loc === 101) {
          carriedTreasures = carriedTreasures.filter(
            (t) => t.n !== OBJ.PLATINUM
          );
        }

        if (carriedTreasures.length === 0) {
          const anyHere = this.treasures.some((t) => this.isHere(t));
          const oneTreasureLeft =
            this.treasuresNotFound === this.impossibleTreasures + 1;
          const lamp = this.objects[OBJ.LAMP];
          const shiverMeTimbers =
            oneTreasureLeft &&
            !anyHere &&
            chest.rooms.length === 0 &&
            this.isHere(lamp) &&
            lamp.prop === 1;

          if (!shiverMeTimbers) {
            if (actor.oldRoom !== actor.room && this.rng.random() < 0.2) {
              this._emitMessage(127);
            }
            continue;
          }

          this._emitMessage(186);
          this._drop(chest, this.chestRoom);
          this._drop(this.objects[OBJ.MESSAGE], 140);
        } else {
          // #6022 Pirate steals all carried treasures
          this._emitMessage(128);
          if (this.objects[OBJ.MESSAGE].rooms.length === 0) {
            this._drop(chest, this.chestRoom);
          }
          this._drop(this.objects[OBJ.MESSAGE], 140);
          for (const t of carriedTreasures) {
            this._drop(t, this.chestRoom);
          }
        }

        actor.oldRoom = actor.room = this.chestRoom;
        actor.hasSeenAdventurer = false;
      }
    }

    // Report dwarves
    if (dwarfCount === 1) {
      this._emitMessage(4);
    } else if (dwarfCount > 1) {
      this._emit({
        kind: 'dynamic',
        key: 'dwarves_here',
        params: { count: dwarfCount },
      });
    }

    if (dwarfAttacks && this.dwarfStage === 2) {
      this.dwarfStage = 3;
    }

    let k = 6;
    if (dwarfAttacks === 1) {
      this._emitMessage(5);
      k = 52;
    } else if (dwarfAttacks > 1) {
      this._emit({
        kind: 'dynamic',
        key: 'dwarves_throw',
        params: { count: dwarfAttacks },
      });
      k = 6;
    }

    if (dwarfAttacks > 0) {
      if (knifeWounds === 0) {
        this._emitMessage(k);
      } else {
        if (knifeWounds === 1) {
          this._emitMessage(k + 1);
        } else {
          this._emit({
            kind: 'dynamic',
            key: 'dwarves_hit',
            params: { count: knifeWounds },
          });
        }
        this.oldloc2 = this.loc;
        this._die();
        return;
      }
    }

    this._describeLocation();
  }

  _describeLocation() {
    const loc = this.loc;
    if (loc === 0) {
      this._die();
      return;
    }

    const room = this.rooms[loc];
    const couldFall = this.isDark && this.couldFallInPit;
    if (couldFall && !room.isForced && this.rng.random() < 0.35) {
      this._dieHere();
      return;
    }

    if (this.objects[OBJ.BEAR].isToting) {
      this._emitMessage(141);
    }

    if (this.isDark && !room.isForced) {
      this._emitMessage(16);
    } else {
      const doShort =
        this.roomTimesDescribed[loc] % this.fullDescriptionPeriod !== 0;
      this.roomTimesDescribed[loc] += 1;
      if (doShort && room.short) {
        this._emit({ kind: 'room_short', roomId: loc });
      } else if (room.long) {
        this._emit({ kind: 'room_long', roomId: loc });
      }
    }

    if (room.isForced) {
      this._doMotion(this.vocabById[2]);
      return;
    }

    if (loc === 33 && this.rng.random() < 0.25 && !this.isClosing) {
      this._emitMessage(8);
    }

    if (!this.isDark) {
      for (const obj of this.objectsHere) {
        if (obj.n === OBJ.STEPS && this.objects[OBJ.GOLD].isToting) {
          continue;
        }
        if (obj.prop < 0) {
          if (this.isClosed) continue;
          obj.prop = obj.n === OBJ.RUG || obj.n === OBJ.CHAIN ? 1 : 0;
          this.treasuresNotFound -= 1;
          if (
            this.treasuresNotFound > 0 &&
            this.treasuresNotFound === this.impossibleTreasures
          ) {
            this.lampTurns = Math.min(35, this.lampTurns);
          }
        }
        let prop = obj.prop;
        if (obj.n === OBJ.STEPS && loc === obj.rooms[1]) {
          prop = 1;
        }
        this._emitObjectDesc(obj.n, prop);
      }
    }

    this._finishTurn();
  }

  _sayOkayAndFinish() {
    this._emitMessage(54);
    this._finishTurn();
  }

  _finishTurn(obj = null) {
    // Advance RNG so each input affects future
    this.rng.random();

    // Check hints
    for (const hint of Object.values(this.hints)) {
      if (hint.turnsNeeded === 9999 || hint.used) continue;
      if (hint.rooms.includes(this.loc)) {
        hint.turnCounter += 1;
        if (hint.turnCounter >= hint.turnsNeeded) {
          if (hint.n !== 5) {
            hint.turnCounter = 0;
          }
          if (this._shouldOfferHint(hint, obj)) {
            hint.turnCounter = 0;
            this._askYesNo(hint.question, 'hint', false, { hintId: hint.n });
            return;
          }
        }
      } else {
        hint.turnCounter = 0;
      }
    }

    if (this.isClosed) {
      const oyster = this.objects[OBJ.OYSTER];
      if (oyster.prop < 0 && oyster.isToting) {
        this._emitObjectDesc(OBJ.OYSTER, 1);
      }
      for (const item of this.inventory) {
        if (item.prop < 0) {
          item.prop = -1 - item.prop;
        }
      }
    }

    this.couldFallInPit = this.isDark;
    if (this.knifeLocation && this.knifeLocation !== this.loc) {
      this.knifeLocation = null;
    }
  }

  _doMotion(word) {
    const canonical = word.canonical;
    if (canonical === 'null') {
      this._moveTo();
      return;
    }

    if (canonical === 'back') {
      const dest = this.rooms[this.oldloc].isForced
        ? this.oldloc2
        : this.oldloc;
      this.oldloc2 = this.oldloc;
      this.oldloc = this.loc;
      if (dest === this.loc) {
        this._emitMessage(91);
        this._moveTo();
        return;
      }
      let alt = null;
      let foundWord = null;
      for (const move of this.rooms[this.loc].moves) {
        if (move.action.type === 'room' && move.action.n === dest) {
          foundWord = this.vocabById[move.verbs[0]];
          break;
        } else if (
          move.action.type === 'room' &&
          this.rooms[move.action.n].isForced &&
          this.rooms[move.action.n].moves[0].action.type === 'room' &&
          this.rooms[move.action.n].moves[0].action.n === dest
        ) {
          alt = this.vocabById[move.verbs[0]];
        }
      }
      if (foundWord) {
        word = foundWord;
      } else if (alt) {
        word = alt;
      } else {
        this._emitMessage(140);
        this._moveTo();
        return;
      }
    } else if (canonical === 'look') {
      if (this.lookComplaints > 0) {
        this._emitMessage(15);
        this.lookComplaints -= 1;
      }
      this.roomTimesDescribed[this.loc] = 0;
      this._moveTo();
      this.couldFallInPit = false;
      return;
    } else if (canonical === 'cave') {
      this._emitMessage(isAboveground(this.loc) ? 57 : 58);
      this._moveTo();
      return;
    }

    this.oldloc2 = this.oldloc;
    this.oldloc = this.loc;

    let hasMatchedYet = false;
    for (const move of this.rooms[this.loc].moves) {
      if (!hasMatchedYet) {
        hasMatchedYet = move.isForced || move.verbs.includes(word.n);
        if (!hasMatchedYet) continue;
      }

      const c = move.condition;
      let allowed = false;
      if (c[0] === null || c[0] === 'not_dwarf') {
        allowed = true;
      } else if (c[0] === '%') {
        allowed = 100 * this.rng.random() < c[1];
      } else if (c[0] === 'carrying') {
        allowed = this.objects[c[1]].isToting;
      } else if (c[0] === 'carrying_or_in_room_with') {
        allowed = this.isHere(this.objects[c[1]]);
      } else if (c[0] === 'prop!=') {
        allowed = this.objects[c[1]].prop !== c[2];
      }

      if (!allowed) continue;

      if (move.action.type === 'room') {
        this._moveTo(move.action.n);
        return;
      } else if (move.action.type === 'message') {
        this._emitMessage(move.action.n);
        this._moveTo();
        return;
      } else if (move.action.type === 'special') {
        const spec = move.action.n;
        if (spec === 301) {
          const inv = this.inventory;
          const emerald = this.objects[OBJ.EMERALD];
          if (inv.length !== 0 && !(inv.length === 1 && inv[0] === emerald)) {
            this._emitMessage(117);
            this._moveTo();
          } else if (this.loc === 100) {
            this._moveTo(99);
          } else {
            this._moveTo(100);
          }
          return;
        } else if (spec === 302) {
          this._drop(this.objects[OBJ.EMERALD], this.loc);
          this._doMotion(word);
          return;
        } else if (spec === 303) {
          const troll = this.objects[OBJ.TROLL];
          const troll2 = this.objects[OBJ.TROLL2];
          if (troll.prop === 1) {
            this._emitObjectDesc(OBJ.TROLL, 1);
            troll.prop = 0;
            troll.rooms = [...troll.startingRooms];
            this._destroy(troll2);
            this._moveTo();
            return;
          } else {
            const otherSide = troll.startingRooms.find((r) => r !== this.loc);
            const fromLoc = this.loc;
            this.loc = otherSide;
            this._recordDiscovery(fromLoc, otherSide, this.lastMoveVerb);
            if (troll.prop === 0) troll.prop = 1;
            const bear = this.objects[OBJ.BEAR];
            if (!bear.isToting) {
              this._moveTo();
              return;
            }
            this._emitMessage(162);
            this.objects[OBJ.CHASM].prop = 1;
            troll.prop = 2;
            this._drop(bear, this.loc);
            bear.isFixed = true;
            bear.prop = 3;
            if (this.objects[OBJ.SPICES].prop < 0) {
              this.impossibleTreasures += 1;
            }
            this.oldloc2 = this.loc;
            this._die();
            return;
          }
        }
      }
    }

    // #50 No valid move
    const n = word.n;
    if ((n >= 29 && n <= 30) || (n >= 43 && n <= 50)) {
      this._emitMessage(9);
    } else if (n === 7 || n === 36 || n === 37) {
      this._emitMessage(10);
    } else if (n === 11 || n === 19) {
      this._emitMessage(11);
    } else if (n === 62 || n === 65) {
      this._emitMessage(42);
    } else if (n === 17) {
      this._emitMessage(80);
    } else {
      this._emitMessage(12);
    }
    this._moveTo();
  }

  // ---- Death & Reincarnation ----

  _dieHere() {
    this._emitMessage(23);
    this.oldloc2 = this.loc;
    this._die();
  }

  _die() {
    this.deaths += 1;
    this.isDead = true;

    if (this.isClosing) {
      this._emitMessage(131);
      this._scoreAndExit();
      return;
    }

    this._askYesNo(79 + this.deaths * 2, 'die_reincarnate', false);
  }

  // ---- Verb dispatch ----

  _askVerbWhat(verb) {
    this._emit({
      kind: 'dynamic',
      key: 'verb_what',
      params: { verbText: verb.text, verbId: verb.n },
    });
    this._finishTurn();
  }

  _writeDefaultMessage(verb) {
    if (verb.defaultMessage) {
      this._emitMessage(verb.defaultMessage);
    }
    this._finishTurn();
  }

  _invokeIntransitive(name, verb) {
    switch (name) {
      case 'walk':
      case 'drop':
      case 'say':
      case 'wave':
      case 'calm':
      case 'rub':
      case 'throw':
      case 'find':
      case 'feed':
      case 'break':
      case 'wake':
        return this._askVerbWhat(verb);
      case 'nothing':
        return this._sayOkayAndFinish();
      case 'carry':
        return this._iCarry(verb);
      case 'unlock':
      case 'lock':
        return this._iUnlock(verb);
      case 'light':
        return this._tLight(verb);
      case 'extinguish':
        return this._tExtinguish(verb);
      case 'attack':
        return this._iAttack(verb);
      case 'pour':
        return this._iPour(verb);
      case 'eat':
        return this._iEat(verb);
      case 'drink':
        return this._iDrink(verb);
      case 'quit':
        return this._iQuit(verb);
      case 'inventory':
        return this._iInventory(verb);
      case 'fill':
        return this._iFill(verb);
      case 'blast':
        return this._tBlast(verb);
      case 'score':
        return this._iScore(verb);
      case 'fee':
        return this._iFee(verb);
      case 'brief':
        return this._iBrief(verb);
      case 'read':
        return this._iRead(verb);
      case 'suspend':
        this._emit({ kind: 'dynamic', key: 'save_hint' });
        return this._finishTurn();
      case 'hours':
        this._emit({ kind: 'dynamic', key: 'hours_open' });
        return;
      default:
        return this._writeDefaultMessage(verb);
    }
  }

  _invokeTransitive(name, verb, obj) {
    switch (name) {
      case 'nothing':
        return this._sayOkayAndFinish();
      case 'calm':
      case 'quit':
      case 'score':
      case 'fee':
      case 'brief':
      case 'hours':
      case 'walk':
      case 'suspend':
        return this._writeDefaultMessage(verb);
      case 'carry':
        return this._tCarry(verb, obj);
      case 'drop':
        return this._tDrop(verb, obj);
      case 'unlock':
      case 'lock':
        return this._tUnlock(verb, obj);
      case 'light':
        return this._tLight(verb, obj);
      case 'extinguish':
        return this._tExtinguish(verb, obj);
      case 'wave':
        return this._tWave(verb, obj);
      case 'attack':
        return this._tAttack(verb, obj);
      case 'pour':
        return this._tPour(verb, obj);
      case 'eat':
        return this._tEat(verb, obj);
      case 'drink':
        return this._tDrink(verb, obj);
      case 'rub':
        return this._tRub(verb, obj);
      case 'throw':
        return this._tThrow(verb, obj);
      case 'find':
      case 'inventory':
        return this._tFind(verb, obj);
      case 'feed':
        return this._tFeed(verb, obj);
      case 'fill':
        return this._tFill(verb, obj);
      case 'blast':
        return this._tBlast(verb, obj);
      case 'read':
        return this._tRead(verb, obj);
      case 'break':
        return this._tBreak(verb, obj);
      case 'wake':
        return this._tWake(verb, obj);
      default:
        return this._writeDefaultMessage(verb);
    }
  }

  // ---- Individual verb handlers ----

  _iCarry(verb) {
    const isDwarfHere = this.dwarves.some((d) => d.room === this.loc);
    const objs = this.objectsHere;
    if (objs.length !== 1 || isDwarfHere) {
      this._askVerbWhat(verb);
    } else {
      this._tCarry(verb, objs[0]);
    }
  }

  _tCarry(verb, obj) {
    if (obj.isToting) {
      this._writeDefaultMessage(verb);
      return;
    }
    if (obj.isFixed || obj.rooms.length > 1) {
      if (obj.n === OBJ.PLANT && obj.prop <= 0) {
        this._emitMessage(115);
      } else if (obj.n === OBJ.BEAR && obj.prop === 1) {
        this._emitMessage(169);
      } else if (obj.n === OBJ.CHAIN && this.objects[OBJ.CHAIN].prop !== 0) {
        this._emitMessage(170);
      } else {
        this._emitMessage(25);
      }
      this._finishTurn();
      return;
    }
    const bottle = this.objects[OBJ.BOTTLE];
    if (obj.n === OBJ.WATER || obj.n === OBJ.OIL) {
      if (this.isHere(bottle) && bottle.contents === obj.n) {
        obj = bottle;
      } else {
        if (!bottle.isToting) {
          this._emitMessage(104);
        } else if (bottle.contents !== null) {
          this._emitMessage(105);
        } else {
          this._tFill(verb, bottle);
          return;
        }
        this._finishTurn();
        return;
      }
    }
    if (this.inventory.length >= 7) {
      this._emitMessage(92);
      this._finishTurn();
      return;
    }
    const bird = this.objects[OBJ.BIRD];
    const cage = this.objects[OBJ.CAGE];
    if (obj.n === OBJ.BIRD && obj.prop === 0) {
      if (this.objects[OBJ.ROD].isToting) {
        this._emitMessage(26);
        this._finishTurn(obj);
        return;
      }
      if (!cage.isToting) {
        this._emitMessage(27);
        this._finishTurn();
        return;
      }
      bird.prop = 1;
    }
    if ((obj.n === OBJ.BIRD || obj.n === OBJ.CAGE) && bird.prop !== 0) {
      this._carry(bird);
      this._carry(cage);
    } else {
      this._carry(obj);
      if (obj.n === OBJ.BOTTLE && bottle.contents !== null) {
        this._carry(this.objects[bottle.contents]);
      }
    }
    this._sayOkayAndFinish();
  }

  _tDrop(verb, obj) {
    const rod = this.objects[OBJ.ROD];
    const rod2 = this.objects[OBJ.ROD2];
    if (obj.n === OBJ.ROD && !rod.isToting && rod2.isToting) {
      obj = rod2;
    }
    if (!obj.isToting) {
      this._writeDefaultMessage(verb);
      return;
    }

    const bird = this.objects[OBJ.BIRD];
    const snake = this.objects[OBJ.SNAKE];
    const dragon = this.objects[OBJ.DRAGON];
    const bear = this.objects[OBJ.BEAR];
    const troll = this.objects[OBJ.TROLL];
    const vase = this.objects[OBJ.VASE];
    const pillow = this.objects[OBJ.PILLOW];
    const bottle = this.objects[OBJ.BOTTLE];

    if (obj.n === OBJ.BIRD && this.isHere(snake)) {
      this._emitMessage(30);
      if (this.isClosed) {
        this._wakeRepositoryDwarves();
        return;
      }
      snake.prop = 1;
      this._destroy(snake);
    } else if (obj.n === OBJ.COINS && this.isHere(this.objects[OBJ.MACHINE])) {
      this._destroy(obj);
      this._drop(this.objects[OBJ.BATTERIES], this.loc);
      this._emitObjectDesc(OBJ.BATTERIES, 0);
      this._finishTurn();
      return;
    } else if (obj.n === OBJ.BIRD && this.isHere(dragon) && dragon.prop === 0) {
      this._emitMessage(154);
      this._destroy(bird);
      bird.prop = 0;
      if (snake.rooms.length > 0) {
        this.impossibleTreasures += 1;
      }
      this._finishTurn();
      return;
    } else if (obj.n === OBJ.BEAR && this.isHere(troll)) {
      this._emitMessage(163);
      this._destroy(troll);
      this.objects[OBJ.TROLL2].rooms = [...troll.startingRooms];
      troll.prop = 2;
    } else if (obj.n === OBJ.VASE && this.loc !== 96) {
      if (this.isAt(pillow, this.loc)) {
        vase.prop = 0;
      } else {
        vase.prop = 2;
        vase.isFixed = true;
      }
      this._emitObjectDesc(OBJ.VASE, vase.prop + 1);
    } else {
      this._emitMessage(54);
    }

    if (obj.n === bottle.contents) {
      obj = bottle;
    }
    if (obj.n === OBJ.BOTTLE && bottle.contents !== null) {
      this._hide(this.objects[bottle.contents]);
    }
    if (obj.n === OBJ.CAGE && bird.prop !== 0) {
      this._drop(bird, this.loc);
    } else if (obj.n === OBJ.BIRD) {
      obj.prop = 0;
    }
    this._drop(obj, this.loc);
    this._finishTurn();
  }

  _tSay(verb, word) {
    if ([62, 65, 71, 2025].includes(word.n)) {
      this._dispatchCommand([word.text]);
    } else {
      this._emit({
        kind: 'dynamic',
        key: 'okay_say',
        params: { wordText: word.text },
      });
      this._finishTurn();
    }
  }

  _iUnlock(verb) {
    const candidates = [OBJ.GRATE, OBJ.DOOR, OBJ.OYSTER, OBJ.CLAM, OBJ.CHAIN]
      .map((id) => this.objects[id])
      .filter((o) => this.isHere(o));
    if (candidates.length > 1) {
      this._askVerbWhat(verb);
    } else if (candidates.length === 1) {
      this._tUnlock(verb, candidates[0]);
    } else {
      this._emitMessage(28);
      this._finishTurn();
    }
  }

  _tUnlock(verb, obj) {
    const isLock = verb.canonical === 'lock';
    if (obj.n === OBJ.CLAM || obj.n === OBJ.OYSTER) {
      const oy = obj.n === OBJ.OYSTER ? 1 : 0;
      if (isLock) {
        this._emitMessage(61);
      } else if (!this.objects[OBJ.TRIDENT].isToting) {
        this._emitMessage(122 + oy);
      } else if (obj.isToting) {
        this._emitMessage(120 + oy);
      } else if (obj.n === OBJ.OYSTER) {
        this._emitMessage(125);
      } else {
        this._emitMessage(124);
        this._destroy(this.objects[OBJ.CLAM]);
        this._drop(this.objects[OBJ.OYSTER], this.loc);
        this._drop(this.objects[OBJ.PEARL], 105);
      }
    } else if (obj.n === OBJ.DOOR) {
      this._emitMessage(obj.prop === 1 ? 54 : 111);
    } else if (obj.n === OBJ.CAGE) {
      this._emitMessage(32);
    } else if (obj.n === OBJ.KEYS) {
      this._emitMessage(55);
    } else if (obj.n === OBJ.GRATE || obj.n === OBJ.CHAIN) {
      if (!this.isHere(this.objects[OBJ.KEYS])) {
        this._emitMessage(31);
      } else if (obj.n === OBJ.CHAIN) {
        const chain = this.objects[OBJ.CHAIN];
        const bear = this.objects[OBJ.BEAR];
        if (!isLock) {
          if (chain.prop === 0) {
            this._emitMessage(37);
          } else if (bear.prop === 0) {
            this._emitMessage(41);
          } else {
            chain.prop = 0;
            chain.isFixed = false;
            if (bear.prop !== 3) bear.prop = 2;
            bear.isFixed = 2 - bear.prop !== 0;
            this._emitMessage(171);
          }
        } else {
          if (!chain.startingRooms.includes(this.loc)) {
            this._emitMessage(173);
          } else if (chain.prop !== 0) {
            this._emitMessage(34);
          } else {
            chain.prop = 2;
            if (chain.isToting) this._drop(chain, this.loc);
            chain.isFixed = true;
            this._emitMessage(172);
          }
        }
      } else if (this.isClosing) {
        if (!this.panic) {
          this.clock2 = 15;
          this.panic = true;
        }
        this._emitMessage(130);
      } else {
        const oldprop = obj.prop;
        obj.prop = isLock ? 0 : 1;
        this._emitMessage(34 + oldprop + 2 * obj.prop);
      }
    } else {
      this._writeDefaultMessage(verb);
      return;
    }
    this._finishTurn();
  }

  _tLight(verb) {
    const lamp = this.objects[OBJ.LAMP];
    if (!this.isHere(lamp)) {
      this._writeDefaultMessage(verb);
      return;
    }
    if (this.lampTurns <= 0) {
      this._emitMessage(184);
    } else {
      lamp.prop = 1;
      this._emitMessage(39);
      if (this.rooms[this.loc].isDark) {
        this._describeLocation();
        return;
      }
    }
    this._finishTurn();
  }

  _tExtinguish(verb) {
    const lamp = this.objects[OBJ.LAMP];
    if (!this.isHere(lamp)) {
      this._writeDefaultMessage(verb);
      return;
    }
    lamp.prop = 0;
    this._emitMessage(40);
    if (this.rooms[this.loc].isDark) {
      this._emitMessage(16);
    }
    this._finishTurn();
  }

  _tWave(verb, obj) {
    const fissure = this.objects[OBJ.FISSURE];
    if (
      obj.n === OBJ.ROD &&
      obj.isToting &&
      this.isHere(fissure) &&
      !this.isClosing
    ) {
      fissure.prop = fissure.prop ? 0 : 1;
      this._emitObjectDesc(OBJ.FISSURE, 2 - fissure.prop);
    } else if (
      obj.isToting ||
      (obj.n === OBJ.ROD && this.objects[OBJ.ROD2].isToting)
    ) {
      if (verb.defaultMessage) this._emitMessage(verb.defaultMessage);
    } else {
      this._emitMessage(29);
    }
    this._finishTurn();
  }

  _iAttack(verb) {
    const enemies = [OBJ.SNAKE, OBJ.DRAGON, OBJ.TROLL, OBJ.BEAR]
      .map((id) => this.objects[id])
      .filter((o) => this.isHere(o));
    const dwarfHere =
      this.dwarfStage >= 2 && this.dwarves.some((d) => d.room === this.loc);
    if (dwarfHere) {
      enemies.push(this.objects[OBJ.DWARF]);
    }
    if (enemies.length > 1) return this._askVerbWhat(verb);
    if (enemies.length === 1) return this._tAttack(verb, enemies[0]);

    const targets = [];
    if (this.isHere(this.objects[OBJ.BIRD]) && verb.canonical !== 'throw') {
      targets.push(this.objects[OBJ.BIRD]);
    }
    if (
      this.isHere(this.objects[OBJ.CLAM]) ||
      this.isHere(this.objects[OBJ.OYSTER])
    ) {
      targets.push(this.objects[OBJ.CLAM]);
    }
    if (targets.length > 1) return this._askVerbWhat(verb);
    if (targets.length === 1) return this._tAttack(verb, targets[0]);
    return this._tAttack(verb, null);
  }

  _tAttack(verb, obj) {
    if (obj && obj.n === OBJ.BIRD) {
      if (this.isClosed) {
        this._emitMessage(137);
      } else {
        this._destroy(obj);
        obj.prop = 0;
        if (this.objects[OBJ.SNAKE].rooms.length > 0) {
          this.impossibleTreasures += 1;
        }
        this._emitMessage(45);
      }
    } else if (obj && (obj.n === OBJ.CLAM || obj.n === OBJ.OYSTER)) {
      this._emitMessage(150);
    } else if (obj && obj.n === OBJ.SNAKE) {
      this._emitMessage(46);
    } else if (obj && obj.n === OBJ.DWARF) {
      if (this.isClosed) {
        this._wakeRepositoryDwarves();
        return;
      }
      this._emitMessage(49);
    } else if (obj && obj.n === OBJ.DRAGON) {
      if (this.objects[OBJ.DRAGON].prop !== 0) {
        this._emitMessage(167);
      } else {
        this._askYesNo(49, 'kill_dragon', true);
        return;
      }
    } else if (obj && obj.n === OBJ.TROLL) {
      this._emitMessage(157);
    } else if (obj && obj.n === OBJ.BEAR) {
      this._emitMessage(165 + Math.floor((this.objects[OBJ.BEAR].prop + 1) / 2));
    } else {
      this._emitMessage(44);
    }
    this._finishTurn();
  }

  _iPour(verb) {
    const bottle = this.objects[OBJ.BOTTLE];
    if (bottle.contents === null) {
      this._askVerbWhat(verb);
    } else {
      this._tPour(verb, this.objects[bottle.contents]);
    }
  }

  _tPour(verb, obj) {
    if (obj.n === OBJ.BOTTLE) return this._iPour(verb);
    if (!obj.isToting) {
      this._writeDefaultMessage(verb);
      return;
    }
    if (obj.n !== OBJ.OIL && obj.n !== OBJ.WATER) {
      this._emitMessage(78);
      this._finishTurn();
      return;
    }
    const bottle = this.objects[OBJ.BOTTLE];
    bottle.prop = 1;
    bottle.contents = null;
    this._hide(obj);

    const plant = this.objects[OBJ.PLANT];
    const plant2 = this.objects[OBJ.PLANT2];
    const door = this.objects[OBJ.DOOR];

    if (this.isHere(plant)) {
      if (obj.n !== OBJ.WATER) {
        this._emitMessage(112);
      } else {
        this._emitObjectDesc(OBJ.PLANT, plant.prop + 1);
        plant.prop = (plant.prop + 2) % 6;
        plant2.prop = Math.floor(plant.prop / 2);
        this._moveTo();
        return;
      }
    } else if (this.isHere(door)) {
      door.prop = obj.n === OBJ.OIL ? 1 : 0;
      this._emitMessage(113 + door.prop);
    } else {
      this._emitMessage(77);
    }
    this._finishTurn();
  }

  _iEat(verb) {
    const food = this.objects[OBJ.FOOD];
    if (this.isHere(food)) {
      this._tEat(verb, food);
    } else {
      this._askVerbWhat(verb);
    }
  }

  _tEat(verb, obj) {
    if (obj.n === OBJ.FOOD) {
      this._destroy(obj);
      this._emitMessage(72);
    } else if (
      [
        OBJ.BIRD,
        OBJ.SNAKE,
        OBJ.CLAM,
        OBJ.OYSTER,
        OBJ.DWARF,
        OBJ.DRAGON,
        OBJ.TROLL,
        OBJ.BEAR,
      ].includes(obj.n)
    ) {
      this._emitMessage(71);
    } else {
      this._writeDefaultMessage(verb);
      return;
    }
    this._finishTurn();
  }

  _iDrink(verb) {
    const water = this.objects[OBJ.WATER];
    if (this.isHere(water) || this.rooms[this.loc].liquid === OBJ.WATER) {
      this._tDrink(verb, water);
    } else {
      this._askVerbWhat(verb);
    }
  }

  _tDrink(verb, obj) {
    if (obj.n !== OBJ.WATER) {
      this._emitMessage(110);
    } else if (this.isHere(this.objects[OBJ.WATER])) {
      const bottle = this.objects[OBJ.BOTTLE];
      bottle.prop = 1;
      bottle.contents = null;
      this._destroy(this.objects[OBJ.WATER]);
      this._emitMessage(74);
    } else if (this.rooms[this.loc].liquid === OBJ.WATER) {
      this._writeDefaultMessage(verb);
      return;
    }
    this._finishTurn();
  }

  _tRub(verb, obj) {
    if (obj.n === OBJ.LAMP) {
      this._writeDefaultMessage(verb);
      return;
    }
    this._emitMessage(71);
    this._finishTurn();
  }

  _tThrow(verb, obj) {
    const rod = this.objects[OBJ.ROD];
    const rod2 = this.objects[OBJ.ROD2];
    if (obj.n === OBJ.ROD && !rod.isToting && rod2.isToting) {
      obj = rod2;
    }
    if (!obj.isToting) {
      this._writeDefaultMessage(verb);
      return;
    }
    const troll = this.objects[OBJ.TROLL];
    if (obj.isTreasure && this.isHere(troll)) {
      this._emitMessage(159);
      this._destroy(obj);
      this._destroy(troll);
      this.objects[OBJ.TROLL2].rooms = [...troll.startingRooms];
      this._finishTurn();
      return;
    }
    const bear = this.objects[OBJ.BEAR];
    if (obj.n === OBJ.FOOD && this.isHere(bear)) {
      this._tFeed(verb, bear);
      return;
    }
    if (obj.n !== OBJ.AXE) {
      this._tDrop(verb, obj);
      return;
    }

    const axe = this.objects[OBJ.AXE];
    const dwarvesHere = this.dwarves.filter((d) => d.room === this.loc);
    if (dwarvesHere.length > 0) {
      if (this.rng.choice([true, false, false])) {
        const victim = dwarvesHere[0];
        this.dwarves = this.dwarves.filter((d) => d !== victim);
        this.dwarvesKilled += 1;
        this._emitMessage(this.dwarvesKilled === 1 ? 149 : 47);
      } else {
        this._emitMessage(48);
      }
      this._drop(axe, this.loc);
      this._doMotion(this.vocabByText['null']);
      return;
    }

    const dragon = this.objects[OBJ.DRAGON];
    if (this.isHere(dragon) && dragon.prop === 0) {
      this._emitMessage(152);
      this._drop(axe, this.loc);
      this._doMotion(this.vocabByText['null']);
      return;
    }

    if (this.isHere(troll)) {
      this._emitMessage(158);
      this._drop(axe, this.loc);
      this._doMotion(this.vocabByText['null']);
      return;
    }

    if (this.isHere(bear) && bear.prop === 0) {
      this._emitMessage(164);
      this._drop(axe, this.loc);
      axe.isFixed = true;
      axe.prop = 1;
      this._finishTurn();
      return;
    }

    this._tAttack(verb, null);
  }

  _iQuit() {
    this._askYesNo(22, 'quit', false);
  }

  _tFind(verb, obj) {
    if (obj.isToting) {
      this._emitMessage(24);
    } else if (this.isClosed) {
      this._emitMessage(138);
    } else if (
      this.isHere(obj) ||
      obj.n === this.rooms[this.loc].liquid ||
      (obj.n === OBJ.DWARF && this.dwarves.some((d) => d.room === this.loc))
    ) {
      this._emitMessage(94);
    } else {
      this._writeDefaultMessage(verb);
      return;
    }
    this._finishTurn();
  }

  _iInventory() {
    const objs = this.inventory.filter((o) => o.n !== OBJ.BEAR);
    if (objs.length > 0) {
      this._emitMessage(99);
      for (const o of objs) {
        this._emit({ kind: 'inventory_item', objId: o.n });
      }
    }
    if (this.objects[OBJ.BEAR].isToting) {
      this._emitMessage(141);
    }
    if (objs.length === 0) {
      this._emitMessage(98);
    }
    this._finishTurn();
  }

  _tFeed(verb, obj) {
    if (obj.n === OBJ.BIRD) {
      this._emitMessage(100);
    } else if (obj.n === OBJ.TROLL) {
      this._emitMessage(182);
    } else if (obj.n === OBJ.DRAGON) {
      this._emitMessage(this.objects[OBJ.DRAGON].prop !== 0 ? 110 : 102);
    } else if (obj.n === OBJ.SNAKE) {
      const bird = this.objects[OBJ.BIRD];
      if (this.isClosed || !this.isHere(bird)) {
        this._emitMessage(102);
      } else {
        this._emitMessage(101);
        this._destroy(bird);
        bird.prop = 0;
        this.impossibleTreasures += 1;
      }
    } else if (obj.n === OBJ.DWARF) {
      if (this.isHere(this.objects[OBJ.FOOD])) {
        this._emitMessage(103);
        this.dwarfStage += 1;
      } else {
        this._writeDefaultMessage(verb);
        return;
      }
    } else if (obj.n === OBJ.BEAR) {
      const food = this.objects[OBJ.FOOD];
      const bear = this.objects[OBJ.BEAR];
      if (!this.isHere(food)) {
        if (bear.prop === 0) {
          this._emitMessage(102);
        } else if (bear.prop === 3) {
          this._emitMessage(110);
        } else {
          this._writeDefaultMessage(verb);
          return;
        }
      } else {
        this._destroy(food);
        bear.prop = 1;
        this.objects[OBJ.AXE].isFixed = false;
        this.objects[OBJ.AXE].prop = 0;
        this._emitMessage(168);
      }
    } else {
      this._emitMessage(14);
    }
    this._finishTurn();
  }

  _iFill(verb) {
    if (this.isHere(this.objects[OBJ.BOTTLE])) {
      this._tFill(verb, this.objects[OBJ.BOTTLE]);
    } else {
      this._askVerbWhat(verb);
    }
  }

  _tFill(verb, obj) {
    const liquidId = this.rooms[this.loc].liquid;
    if (obj.n === OBJ.BOTTLE) {
      const bottle = this.objects[OBJ.BOTTLE];
      if (liquidId === null) {
        this._emitMessage(106);
      } else if (bottle.contents !== null) {
        this._emitMessage(105);
      } else {
        bottle.contents = liquidId;
        bottle.prop = liquidId === OBJ.WATER ? 0 : 2;
        if (bottle.isToting) {
          this.objects[liquidId].isToting = true;
        }
        this._emitMessage(liquidId === OBJ.OIL ? 108 : 107);
      }
    } else if (obj.n === OBJ.VASE) {
      const vase = this.objects[OBJ.VASE];
      if (vase.isToting) {
        if (liquidId === null) {
          this._emitMessage(144);
        } else {
          this._emitMessage(145);
          this._drop(vase, this.loc);
          vase.prop = 2;
          vase.isFixed = true;
        }
      } else {
        this._writeDefaultMessage(verb);
        return;
      }
    } else {
      this._writeDefaultMessage(verb);
      return;
    }
    this._finishTurn();
  }

  _tBlast(verb) {
    const rod2 = this.objects[OBJ.ROD2];
    if (rod2.prop < 0 || !this.isClosed) {
      this._writeDefaultMessage(verb);
      return;
    }
    if (this.isHere(rod2)) {
      this.bonus = 135;
    } else if (this.loc === 115) {
      this.bonus = 134;
    } else {
      this.bonus = 133;
    }
    this._emitMessage(this.bonus);
    this._scoreAndExit();
  }

  _iScore() {
    const { score, maxScore } = this.computeScore(true);
    this._emit({
      kind: 'dynamic',
      key: 'score_if_quit',
      params: { score, maxScore },
    });
    this._askYesNo(143, 'score_quit', false);
  }

  _iFee(verb) {
    const n = verb.words.indexOf(verb.text);
    if (n === 0) {
      this.foobar = this.turns;
      this._emitMessage(54);
    } else if (n !== this.turns - this.foobar) {
      this._emitMessage(151);
    } else if (n < 3) {
      this._emitMessage(54);
    } else {
      this.foobar = -1;
      const eggs = this.objects[OBJ.EGGS];
      const start = eggs.startingRooms[0];
      if (this.isAt(eggs, start) || (eggs.isToting && this.loc === start)) {
        this._emitMessage(54);
      } else {
        const troll = this.objects[OBJ.TROLL];
        if (
          eggs.rooms.length === 0 &&
          troll.rooms.length === 0 &&
          troll.prop === 0
        ) {
          troll.prop = 1;
        }
        if (this.loc === start) {
          this._emitObjectDesc(OBJ.EGGS, 0);
        } else if (this.isHere(eggs)) {
          this._emitObjectDesc(OBJ.EGGS, 1);
        } else {
          this._emitObjectDesc(OBJ.EGGS, 2);
        }
        eggs.rooms = [...eggs.startingRooms];
        eggs.isToting = false;
      }
    }
    this._finishTurn();
  }

  _iBrief() {
    this._emitMessage(156);
    this.fullDescriptionPeriod = 10000;
    this.lookComplaints = 0;
    this._finishTurn();
  }

  _iRead(verb) {
    if (this.isClosed && this.objects[OBJ.OYSTER].isToting) {
      this._tRead(verb, this.objects[OBJ.OYSTER]);
      return;
    }
    const objs = [OBJ.MAGAZINE, OBJ.TABLET, OBJ.MESSAGE]
      .map((id) => this.objects[id])
      .filter((o) => this.isHere(o));
    if (objs.length !== 1 || this.isDark) {
      this._askVerbWhat(verb);
    } else {
      this._tRead(verb, objs[0]);
    }
  }

  _tRead(verb, obj) {
    if (this.isDark) {
      this._iSeeNo(obj.names[0], obj.n);
      return;
    }
    if (
      obj.n === OBJ.OYSTER &&
      !this.hints[2].used &&
      this.objects[OBJ.OYSTER].isToting
    ) {
      this._askYesNo(192, 'oyster_clue', false);
      return;
    }
    if (obj.n === OBJ.OYSTER && this.hints[2].used) {
      this._emitMessage(194);
    } else if (obj.n === OBJ.MESSAGE) {
      this._emitMessage(191);
    } else if (obj.n === OBJ.TABLET) {
      this._emitMessage(196);
    } else if (obj.n === OBJ.MAGAZINE) {
      this._emitMessage(190);
    } else {
      this._writeDefaultMessage(verb);
      return;
    }
    this._finishTurn();
  }

  _tBreak(verb, obj) {
    if (obj.n === OBJ.VASE && obj.prop === 0) {
      this._emitMessage(198);
      if (obj.isToting) this._drop(obj, this.loc);
      obj.prop = 2;
      obj.isFixed = true;
    } else if (obj.n === OBJ.MIRROR && this.isClosed) {
      this._emitMessage(197);
      this._wakeRepositoryDwarves();
      return;
    } else if (obj.n === OBJ.MIRROR) {
      this._emitMessage(148);
    } else {
      this._writeDefaultMessage(verb);
      return;
    }
    this._finishTurn();
  }

  _tWake(verb, obj) {
    if (obj.n === OBJ.DWARF && this.isClosed) {
      this._emitMessage(199);
      this._wakeRepositoryDwarves();
    } else {
      this._writeDefaultMessage(verb);
    }
  }

  // ---- Hints & Cave Closing ----

  _shouldOfferHint(hint, obj) {
    switch (hint.n) {
      case 4: // grate
        return (
          this.objects[OBJ.GRATE].prop === 0 &&
          !this.isHere(this.objects[OBJ.KEYS])
        );
      case 5: // bird
        return (
          this.isHere(this.objects[OBJ.BIRD]) &&
          this.objects[OBJ.ROD].isToting &&
          obj &&
          obj.n === OBJ.BIRD
        );
      case 6: // snake
        return (
          this.isHere(this.objects[OBJ.SNAKE]) &&
          !this.isHere(this.objects[OBJ.BIRD])
        );
      case 7: // maze
        return (
          this.objectsHere.length === 0 &&
          this.objectsAt(this.oldloc).length === 0 &&
          this.objectsAt(this.oldloc2).length === 0 &&
          this.inventory.length > 1
        );
      case 8: // dark room
        return (
          this.objects[OBJ.EMERALD].prop !== 1 &&
          this.objects[OBJ.PLATINUM].prop !== 1
        );
      case 9: // Witt's End
        return true;
      default:
        return false;
    }
  }

  _startClosingCave() {
    this.objects[OBJ.GRATE].prop = 0;
    this.objects[OBJ.FISSURE].prop = 0;
    this.dwarves = [];
    const troll = this.objects[OBJ.TROLL];
    this._destroy(troll);
    this.objects[OBJ.TROLL2].rooms = [...troll.startingRooms];
    if (this.objects[OBJ.BEAR].prop !== 3) {
      this._destroy(this.objects[OBJ.BEAR]);
    }
    for (const id of [OBJ.CHAIN, OBJ.AXE]) {
      this.objects[id].prop = 0;
      this.objects[id].isFixed = false;
    }
    this._emitMessage(129);
    this.clock1 = -1;
    this.isClosing = true;
  }

  _closeCave() {
    const ne = 115;
    const sw = 116;
    for (const id of [
      OBJ.BOTTLE,
      OBJ.PLANT,
      OBJ.OYSTER,
      OBJ.LAMP,
      OBJ.ROD,
      OBJ.DWARF,
    ]) {
      const o = this.objects[id];
      o.prop = id === OBJ.BOTTLE ? -2 : -1;
      this._drop(o, ne);
    }
    this.loc = this.oldloc = this.oldloc2 = ne;
    this.discoveredRooms.add(ne);
    for (const id of [
      OBJ.GRATE,
      OBJ.SNAKE,
      OBJ.BIRD,
      OBJ.CAGE,
      OBJ.ROD2,
      OBJ.PILLOW,
    ]) {
      const o = this.objects[id];
      o.prop = id === OBJ.BIRD || id === OBJ.SNAKE ? -2 : -1;
      this._drop(o, sw);
    }
    const mirror = this.objects[OBJ.MIRROR];
    mirror.rooms = [ne, sw];
    mirror.isFixed = true;
    this.isClosed = true;
    for (const o of this.inventory) {
      o.isToting = false;
    }
    this._emitMessage(132);
    this._moveTo();
  }

  _wakeRepositoryDwarves() {
    this._emitMessage(136);
    this._scoreAndExit();
  }

  // ---- Exact 1977 350-point Scoring ----

  computeScore(forScoreCommand = false) {
    let score = 2;
    let maxScore = 2;

    const chestId = OBJ.CHEST;
    let treasuresFound = 0;
    let treasuresDeposited = 0;

    for (const t of this.treasures) {
      let value = 12;
      if (t.n > chestId) value = 16;
      else if (t.n === chestId) value = 14;

      maxScore += value;
      if (t.prop >= 0) {
        score += 2;
        treasuresFound += 1;
      }
      if (t.rooms.length > 0 && t.rooms[0] === 3 && t.prop === 0) {
        score += value - 2;
        treasuresDeposited += 1;
      }
    }

    maxScore += this.maxDeaths * 10;
    score += (this.maxDeaths - this.deaths) * 10;

    maxScore += 4;
    if (!forScoreCommand && !this.gaveUp) {
      score += 4;
    }

    maxScore += 25;
    if (this.dwarfStage > 0) {
      score += 25;
    }

    maxScore += 25;
    if (this.isClosing) {
      score += 25;
    }

    maxScore += 45;
    if (this.isClosed) {
      const bonusMap = { 0: 10, 135: 25, 134: 30, 133: 45 };
      score += bonusMap[this.bonus] ?? 10;
    }

    maxScore += 1;
    if (this.objects[OBJ.MAGAZINE].rooms.includes(108)) {
      score += 1;
    }

    let hintPenalties = 0;
    for (const h of Object.values(this.hints)) {
      if (h.used) {
        score -= h.penalty;
        hintPenalties += h.penalty;
      }
    }

    return {
      score,
      maxScore,
      treasuresFound,
      treasuresDeposited,
      totalTreasures: this.treasures.length,
      hintPenalties,
    };
  }

  _scoreAndExit() {
    const { score, maxScore } = this.computeScore(false);
    this._emit({
      kind: 'dynamic',
      key: 'final_score',
      params: { score, maxScore, turns: this.turns },
    });

    let rankIndex = ADVENT_DATA.classMessages.length - 1;
    for (let i = 0; i < ADVENT_DATA.classMessages.length; i++) {
      if (ADVENT_DATA.classMessages[i][0] >= score) {
        rankIndex = i;
        break;
      }
    }
    this._emit({ kind: 'class_message', rankIndex });

    if (rankIndex < ADVENT_DATA.classMessages.length - 1) {
      const needed = ADVENT_DATA.classMessages[rankIndex][0] + 1 - score;
      // Wait: check 1977 original formula: class_messages[i][0] + 1 - score!
      // Note: In advent.dat, threshold i is max score for rank i, so next rank starts at threshold[i] + 1.
      this._emit({
        kind: 'dynamic',
        key: 'next_rating',
        params: { needed },
      });
    } else {
      this._emit({ kind: 'dynamic', key: 'grandmaster_rating' });
    }
    this.isDone = true;
  }

  // ---- Live status snapshot for modern UI side-panel ----

  getSnapshot() {
    const scoreInfo = this.computeScore(true);
    const liveFinalScore = this.computeScore(false);
    const lamp = this.objects[OBJ.LAMP];
    const inv = this.inventory
      .filter((o) => o.n !== OBJ.BEAR)
      .map((o) => ({
        id: o.n,
        isTreasure: o.isTreasure,
        prop: o.prop,
      }));
    const here = this.isDark
      ? []
      : this.objectsHere.map((o) => ({
          id: o.n,
          isTreasure: o.isTreasure,
          isFixed: o.isFixed || o.rooms.length > 1,
          prop: o.prop,
        }));
    const exits = [];
    const seenTargets = new Set();
    for (const m of this.rooms[this.loc].moves) {
      if (!m.isForced && m.verbs.length > 0) {
        const v = this.vocabById[m.verbs[0]];
        if (v && !seenTargets.has(v.canonical)) {
          seenTargets.add(v.canonical);
          exits.push(v.canonical);
        }
      }
    }

    return {
      loc: this.loc,
      isDark: this.isDark,
      turns: this.turns,
      score: this.isDone ? liveFinalScore.score : scoreInfo.score,
      maxScore: scoreInfo.maxScore,
      treasuresFound: scoreInfo.treasuresFound,
      treasuresDeposited: scoreInfo.treasuresDeposited,
      totalTreasures: scoreInfo.totalTreasures,
      lampOn: lamp.prop === 1,
      lampTurns: this.lampTurns,
      deaths: this.deaths,
      maxDeaths: this.maxDeaths,
      isClosing: this.isClosing,
      isClosed: this.isClosed,
      isDone: this.isDone,
      isDead: this.isDead,
      pendingYesNo: Boolean(this.pendingYesNo),
      bearFollowing: this.objects[OBJ.BEAR].isToting,
      inventory: inv,
      objectsHere: here,
      exits,
      discoveredRooms: Array.from(this.discoveredRooms),
      discoveredEdges: Object.values(this.discoveredEdges),
    };
  }

  // ---- Full JSON Save / Load Serialization ----

  serialize() {
    const objStates = {};
    for (const o of this.objectList) {
      objStates[o.n] = {
        rooms: [...o.rooms],
        prop: o.prop,
        isToting: o.isToting,
        isFixed: o.isFixed,
        contents: o.contents,
      };
    }
    const hintStates = {};
    for (const [n, h] of Object.entries(this.hints)) {
      hintStates[n] = { turnCounter: h.turnCounter, used: h.used };
    }
    return {
      version: 1,
      rngState: this.rng.getState(),
      roomTimesDescribed: { ...this.roomTimesDescribed },
      objects: objStates,
      hints: hintStates,
      lookComplaints: this.lookComplaints,
      fullDescriptionPeriod: this.fullDescriptionPeriod,
      fullWests: this.fullWests,
      dwarfStage: this.dwarfStage,
      dwarvesKilled: this.dwarvesKilled,
      knifeLocation: this.knifeLocation,
      foobar: this.foobar,
      gaveUp: this.gaveUp,
      treasuresNotFound: this.treasuresNotFound,
      impossibleTreasures: this.impossibleTreasures,
      lampTurns: this.lampTurns,
      warnedAboutDimLamp: this.warnedAboutDimLamp,
      bonus: this.bonus,
      isDead: this.isDead,
      deaths: this.deaths,
      maxDeaths: this.maxDeaths,
      turns: this.turns,
      clock1: this.clock1,
      clock2: this.clock2,
      isClosing: this.isClosing,
      panic: this.panic,
      isClosed: this.isClosed,
      isDone: this.isDone,
      couldFallInPit: this.couldFallInPit,
      loc: this.loc,
      oldloc: this.oldloc,
      oldloc2: this.oldloc2,
      chestRoom: this.chestRoom,
      dwarves: this.dwarves.map((d) => ({ ...d })),
      pirate: this.pirate ? { ...this.pirate } : null,
      pendingYesNo: this.pendingYesNo ? { ...this.pendingYesNo } : null,
      discoveredRooms: Array.from(this.discoveredRooms),
      discoveredEdges: { ...this.discoveredEdges },
    };
  }

  deserialize(data) {
    if (!data || data.version !== 1) {
      throw new Error('Invalid save data format');
    }
    this.rng.setState(data.rngState);
    this.roomTimesDescribed = { ...data.roomTimesDescribed };
    for (const o of this.objectList) {
      const st = data.objects[o.n];
      if (st) {
        o.rooms = [...st.rooms];
        o.prop = st.prop;
        o.isToting = st.isToting;
        o.isFixed = st.isFixed;
        o.contents = st.contents;
      }
    }
    for (const [n, h] of Object.entries(this.hints)) {
      const st = data.hints[n];
      if (st) {
        h.turnCounter = st.turnCounter;
        h.used = st.used;
      }
    }
    this.lookComplaints = data.lookComplaints;
    this.fullDescriptionPeriod = data.fullDescriptionPeriod;
    this.fullWests = data.fullWests;
    this.dwarfStage = data.dwarfStage;
    this.dwarvesKilled = data.dwarvesKilled;
    this.knifeLocation = data.knifeLocation;
    this.foobar = data.foobar;
    this.gaveUp = data.gaveUp;
    this.treasuresNotFound = data.treasuresNotFound;
    this.impossibleTreasures = data.impossibleTreasures;
    this.lampTurns = data.lampTurns;
    this.warnedAboutDimLamp = data.warnedAboutDimLamp;
    this.bonus = data.bonus;
    this.isDead = data.isDead;
    this.deaths = data.deaths;
    this.maxDeaths = data.maxDeaths;
    this.turns = data.turns;
    this.clock1 = data.clock1;
    this.clock2 = data.clock2;
    this.isClosing = data.isClosing;
    this.panic = data.panic;
    this.isClosed = data.isClosed;
    this.isDone = data.isDone;
    this.couldFallInPit = data.couldFallInPit;
    this.loc = data.loc;
    this.oldloc = data.oldloc;
    this.oldloc2 = data.oldloc2;
    this.chestRoom = data.chestRoom;
    this.dwarves = (data.dwarves || []).map((d) => ({ ...d }));
    this.pirate = data.pirate ? { ...data.pirate } : null;
    this.pendingYesNo = data.pendingYesNo ? { ...data.pendingYesNo } : null;
    this.discoveredRooms = new Set(data.discoveredRooms || [1]);
    this.discoveredEdges = { ...(data.discoveredEdges || {}) };
  }
}
