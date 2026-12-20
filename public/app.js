// Colossal Cave Adventure (1977 · 350-pt) Web Retro Terminal Controller

import { AdventureGame, OBJ } from '../src/engine/game.js';
import {
  parseUserInput,
  renderTokens,
  getRoomLabel,
  getObjectLabel,
} from '../src/engine/parser.js';
import { getModernHint } from '../src/engine/hints-modern.js';

const STORAGE_PREFIX = 'colossal_cave_1977_save_';
const PREFS_KEY = 'colossal_cave_1977_prefs';

const ASCII_BANNER = `
  ██████╗ ██████╗ ██╗      ██████╗ ███████╗███████╗ █████╗ ██╗      
 ██╔════╝██╔═══██╗██║     ██╔═══██╗██╔════╝██╔════╝██╔══██╗██║      
 ██║     ██║   ██║██║     ██║   ██║███████╗███████╗███████║██║      
 ██║     ██║   ██║██║     ██║   ██║╚════██║╚════██║██╔══██║██║      
 ╚██████╗╚██████╔╝███████╗╚██████╔╝███████║███████║██║  ██║███████╗
  ╚═════╝ ╚═════╝ ╚══════╝ ╚═════╝ ╚══════╝╚══════╝╚═╝  ╚═╝╚══════╝
   C A V E   A D V E N T U R E  ·  1977 CROWTHER & WOODS (350 PTS)
   PDP-10 / ARPANET TERMINAL EMULATOR · BILINGUAL EN / ZH EDITION
`.trimEnd();

// ---- State ----
let game = new AdventureGame();
let lang = 'zh'; // 'zh' | 'en' | 'bilingual'
let theme = 'green'; // 'green' | 'amber' | 'paper'
let soundEnabled = false;
let drawerOpen = false; // Default collapsed for authentic 1977 blind exploration

// Structured transcript so toggling language retroactively re-renders EVERYTHING cleanly!
// Each item: { type: 'cmd', raw, turn } | { type: 'game', tokens } | { type: 'system', en, zh }
let transcript = [];
let cmdHistory = [];
let historyCursor = -1;

// Interactive Map State (persistent coordinates per discovered room)
const mapPos = new Map();
let mapView = { cx: 0, cy: 0, zoom: 1 };
let isDraggingMap = false;
let dragStart = { x: 0, y: 0, cx: 0, cy: 0 };

// Audio Context (lazy-created on user click)
let audioCtx = null;

// ---- DOM References ----
const $ = (id) => document.getElementById(id);
const elOutput = $('terminalOutput');
const elForm = $('commandForm');
const elInput = $('commandInput');
const elGhost = $('ghostHint');
const elQuickBar = $('quickBar');
const elQuickChips = $('quickChips');
const elDrawer = $('assistantDrawer');
const elHintBox = $('hintBox');
const elMapSvg = $('mapSvg');
const elMapViewport = $('mapViewport');
const elMapTooltip = $('mapTooltip');
const elModalBackdrop = $('modalBackdrop');
const elModalTitle = $('modalTitle');
const elModalBody = $('modalBody');

// ---- Subtle Synthesized Teletype Click Sound ----
function playKeyClick(pitch = 680, dur = 0.015) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitch + (Math.random() - 0.5) * 60, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.025, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch {
    // Ignore audio errors if autoplay blocked
  }
}

// ---- Safe Storage Helpers (handles private mode / restricted mobile WebViews) ----
function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

// ---- Preferences Persistence ----
function loadPrefs() {
  try {
    const raw = safeStorageGet(PREFS_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (['zh', 'en', 'bilingual'].includes(p.lang)) lang = p.lang;
    if (['green', 'amber', 'paper'].includes(p.theme)) theme = p.theme;
    if (typeof p.soundEnabled === 'boolean') soundEnabled = p.soundEnabled;
  } catch {
    // ignore
  }
}

function savePrefs() {
  safeStorageSet(PREFS_KEY, JSON.stringify({ lang, theme, soundEnabled }));
}

// ---- UI Localization ----
function applyUiChrome() {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  document.querySelectorAll('[data-theme]').forEach((b) => {
    b.classList.toggle('active', b.dataset.theme === theme);
  });

  const isEn = lang === 'en';
  $('btnSave').textContent = isEn ? 'SAVE' : '存档';
  $('btnLoad').textContent = isEn ? 'LOAD' : '读档';
  $('btnExport').textContent = isEn ? 'LOG' : '导出';
  $('btnSound').textContent = soundEnabled
    ? isEn ? 'SFX:ON' : '音效:开'
    : isEn ? 'SFX:OFF' : '静音';
  $('btnReset').textContent = isEn ? 'NEW' : '新局';
  $('drawerBtnLabel').textContent = isEn ? 'ASSISTANT' : '辅助面板';
  $('btnDrawer').classList.toggle('open', drawerOpen);
  elDrawer.classList.toggle('collapsed', !drawerOpen);

  $('drawerTitle').textContent = isEn ? 'MODERN EXPLORER PANEL' : '现代探险辅助面板';
  $('drawerBadge').textContent = isEn ? '0-PENALTY' : '零扣分辅助';
  $('lblScore').textContent = isEn ? 'SCORE' : '当前得分';
  $('lblTreasures').textContent = isEn ? 'TREASURES' : '已存宝藏';
  $('lblTurns').textContent = isEn ? 'TURNS' : '回合数';
  $('lblLives').textContent = isEn ? 'LIVES' : '剩余复活';
  $('lblLamp').textContent = isEn ? 'BRASS LAMP POWER' : '黄铜提灯电量';
  $('lblLocation').textContent = isEn ? 'LOCATION & EXITS' : '当前位置与可见出口';
  $('lblInventory').textContent = isEn ? 'INVENTORY' : '随身背包';
  $('lblMap').textContent = isEn ? 'DISCOVERED TOPOLOGY MAP' : '已发现房间拓扑简图';
  $('lblHint').textContent = isEn ? 'SPOILER HINT (OPTIONAL)' : '卡关攻略提示（含剧透）';
  $('btnGetHint').textContent = isEn
    ? 'Show spoiler hint for current spot (0 penalty)'
    : '查看当前位置攻略提示（剧透·零扣分）';
  $('lblTreasureTracker').textContent = isEn
    ? '15 CLASSIC TREASURES TRACKER'
    : '15 件经典宝藏图鉴';

  elInput.placeholder = isEn
    ? 'Type command (e.g. ENTER, N, GET LAMP · Tab autocomplete · ↑↓ history)'
    : '输入指令（如：进建筑 / N / GET LAMP / 拿提灯 · Tab 补全 · ↑↓ 翻历史）';
}

// ---- Terminal Rendering ----
function renderEntryElement(item) {
  const div = document.createElement('div');
  if (item.type === 'cmd') {
    div.className = 'entry entry-cmd';
    div.innerHTML = `<span class="cmd-prefix">&gt;</span><span class="cmd-text"></span><span class="cmd-turn">[#${item.turn}]</span>`;
    div.querySelector('.cmd-text').textContent = item.raw;
  } else if (item.type === 'game') {
    div.className = 'entry entry-game';
    div.textContent = renderTokens(item.tokens, lang);
  } else if (item.type === 'system') {
    div.className = 'entry entry-system';
    div.textContent =
      lang === 'en'
        ? item.en
        : lang === 'bilingual'
        ? `${item.zh}\n[${item.en}]`
        : item.zh;
  }
  return div;
}

function rerenderAllTranscript() {
  elOutput.innerHTML = '';
  const banner = document.createElement('div');
  banner.className = 'banner-block';
  banner.textContent = ASCII_BANNER;
  elOutput.appendChild(banner);

  for (const item of transcript) {
    elOutput.appendChild(renderEntryElement(item));
  }
  scrollToBottom();
}

function appendEntry(item, animate = false) {
  transcript.push(item);
  const el = renderEntryElement(item);
  elOutput.appendChild(el);

  if (animate && item.type === 'game') {
    const fullText = el.textContent;
    if (fullText.length > 0 && fullText.length <= 1600) {
      el.textContent = '';
      let idx = 0;
      const step = Math.max(4, Math.ceil(fullText.length / 26));
      const tick = () => {
        idx = Math.min(fullText.length, idx + step);
        el.textContent = fullText.slice(0, idx);
        scrollToBottom();
        if (idx < fullText.length) {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    } else {
      scrollToBottom();
    }
  } else {
    scrollToBottom();
  }
}

function scrollToBottom() {
  elOutput.scrollTop = elOutput.scrollHeight;
}

// ---- Quick Command Chips (Strictly spoiler-free, crystal-clear in both ZH and EN) ----
function renderQuickChips(snap) {
  elQuickChips.innerHTML = '';
  elQuickChips.classList.toggle('yesno-mode', Boolean(snap.pendingYesNo));
  const isEn = lang === 'en';
  const chips = snap.pendingYesNo
    ? [
        { label: isEn ? 'YES' : '是 (Y)', cmd: isEn ? 'yes' : '是', cls: 'yesno', title: 'Yes / 确认' },
        { label: isEn ? 'NO' : '否 (N)', cmd: isEn ? 'no' : '否', cls: 'yesno', title: 'No / 取消' },
      ]
    : [
        { label: isEn ? 'N' : '北 N', cmd: isEn ? 'n' : '北', title: isEn ? 'Go North (N)' : '向北移动 (North / N)' },
        { label: isEn ? 'S' : '南 S', cmd: isEn ? 's' : '南', title: isEn ? 'Go South (S)' : '向南移动 (South / S)' },
        { label: isEn ? 'E' : '东 E', cmd: isEn ? 'e' : '东', title: isEn ? 'Go East (E)' : '向东移动 (East / E)' },
        { label: isEn ? 'W' : '西 W', cmd: isEn ? 'w' : '西', title: isEn ? 'Go West (W)' : '向西移动 (West / W)' },
        { label: isEn ? 'U' : '上 U', cmd: isEn ? 'u' : '上', title: isEn ? 'Go Up (U)' : '向上移动 (Up / U)' },
        { label: isEn ? 'D' : '下 D', cmd: isEn ? 'd' : '下', title: isEn ? 'Go Down (D)' : '向下移动 (Down / D)' },
        { label: isEn ? 'IN' : '进', cmd: isEn ? 'in' : '进', title: isEn ? 'Enter / Go In' : '进入室内/洞口 (In / Enter)' },
        { label: isEn ? 'OUT' : '出', cmd: isEn ? 'out' : '出', title: isEn ? 'Exit / Go Out' : '离开出去 (Out / Exit)' },
        { label: isEn ? 'LOOK' : '观察', cmd: isEn ? 'look' : '观察', title: isEn ? 'Look around (LOOK)' : '重新观察当前房间 (LOOK)' },
        { label: isEn ? 'INV' : '背包', cmd: isEn ? 'inv' : '背包', title: isEn ? 'Check Inventory (INV)' : '查看随身携带物品 (INV)' },
        { label: isEn ? 'SCORE' : '分数', cmd: isEn ? 'score' : '分数', title: isEn ? 'Check Score (SCORE)' : '查看当前分数 (SCORE)' },
        {
          label: snap.lampOn ? (isEn ? 'LAMP OFF' : '关灯') : (isEn ? 'LAMP ON' : '开灯'),
          cmd: snap.lampOn ? (isEn ? 'off' : '关灯') : (isEn ? 'on' : '开灯'),
          title: isEn ? 'Toggle Brass Lamp' : '开关黄铜提灯（亮处关灯可省电）',
        },
      ];

  for (const c of chips) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'q-chip' + (c.cls ? ' ' + c.cls : '');
    btn.textContent = c.label;
    if (c.title) btn.title = c.title;
    btn.addEventListener('click', () => {
      submitCommand(c.cmd);
      elInput.focus();
    });
    elQuickChips.appendChild(btn);
  }
}

const EXIT_LABELS_ZH = {
  north: '北 (N)',
  south: '南 (S)',
  east: '东 (E)',
  west: '西 (W)',
  ne: '东北 (NE)',
  nw: '西北 (NW)',
  se: '东南 (SE)',
  sw: '西南 (SW)',
  upward: '上 (U)',
  d: '下 (D)',
  inward: '进 (IN)',
  out: '出 (OUT)',
  enter: '进入',
  back: '返回',
  building: '进建筑',
  road: '道路',
  hill: '山坡',
  forest: '森林',
  valley: '溪谷',
  stream: '小溪',
  downstream: '下游',
  upstream: '上游',
  gully: '沟壑',
  slit: '岩缝',
  depression: '凹地',
  entrance: '入口',
  surface: '地面',
  passage: '通道',
  crawl: '爬行',
  canyon: '峡谷',
  hall: '大厅',
  pit: '竖井',
  staircase: '石阶',
  steps: '台阶',
  dome: '穹顶',
  crack: '裂缝',
  climb: '攀爬',
  jump: '跳跃',
  cross: '过桥',
  over: '跨过',
  across: '穿过',
  debris: '碎屑室',
  cobble: '鹅卵石',
  slab: '巨石板室',
  bedquilt: '百衲洞',
  oriental: '东方室',
  cavern: '溶洞',
  shell: '贝壳室',
  reservoir: '蓄水池',
  dark: '黑暗室',
  giant: '巨人厅',
  barren: '荒室',
  fork: '岔口',
  view: '绝景',
  office: '办公室',
};

// ---- Assistant Side Panel & SVG Auto-Map ----
function updateAssistantPanel() {
  const snap = game.getSnapshot();
  renderQuickChips(snap);

  $('valScore').textContent = String(snap.score);
  $('valTreasures').textContent = String(snap.treasuresDeposited);
  $('valTurns').textContent = String(snap.turns);
  $('valLives').textContent = `${Math.max(0, snap.maxDeaths - snap.deaths)}/${snap.maxDeaths}`;

  const lampMax = snap.lampTurns > 330 ? 2830 : 330;
  const pct = Math.max(0, Math.min(100, Math.round((snap.lampTurns / lampMax) * 100)));
  const lampStatus = snap.lampOn
    ? lang === 'en' ? 'ON' : '已点亮'
    : lang === 'en' ? 'OFF' : '熄灭';
  $('valLamp').textContent =
    lang === 'en'
      ? `${lampStatus} · ${Math.max(0, snap.lampTurns)} turns`
      : `${lampStatus} · 剩余 ${Math.max(0, snap.lampTurns)} 回合`;
  const lampBar = $('lampBar');
  lampBar.style.width = `${pct}%`;
  lampBar.classList.toggle('low', snap.lampTurns <= 45);

  $('valLocation').textContent = `#${snap.loc} · ${getRoomLabel(snap.loc, lang)}`;

  // Exits
  const exitList = $('exitList');
  exitList.innerHTML = '';
  if (snap.exits.length === 0) {
    exitList.innerHTML = `<span class="chip-empty">${lang === 'en' ? 'None visible' : '无显式出口'}</span>`;
  } else {
    for (const ex of snap.exits.slice(0, 10)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent =
        lang === 'en' ? ex.toUpperCase() : EXIT_LABELS_ZH[ex] || ex.toUpperCase();
      b.addEventListener('click', () => {
        submitCommand(ex);
        elInput.focus();
      });
      exitList.appendChild(b);
    }
  }

  // Inventory
  const invList = $('inventoryList');
  invList.innerHTML = '';
  $('valInvCount').textContent = `${game.inventory.length} / 7`;
  if (snap.inventory.length === 0 && !snap.bearFollowing) {
    invList.innerHTML = `<span class="chip-empty">${lang === 'en' ? 'Empty-handed' : '两手空空'}</span>`;
  } else {
    for (const item of snap.inventory) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (item.isTreasure ? ' treasure' : '');
      b.textContent = getObjectLabel(item.id, lang);
      b.title = lang === 'en' ? 'Click to insert DROP command' : '点击填入“放下”指令';
      b.addEventListener('click', () => {
        const objWord = game.objects[item.id].names[0];
        elInput.value = `drop ${objWord}`;
        elInput.focus();
      });
      invList.appendChild(b);
    }
    if (snap.bearFollowing) {
      const b = document.createElement('span');
      b.className = 'chip';
      b.textContent = lang === 'en' ? 'TAME BEAR (Following)' : '温顺洞熊（跟随中）';
      invList.appendChild(b);
    }
  }

  // Treasures Checklist
  const tList = $('treasureList');
  tList.innerHTML = '';
  for (const t of game.treasures) {
    const li = document.createElement('li');
    const deposited = t.rooms.includes(3) && t.prop === 0;
    const seen = t.prop >= 0;
    li.className =
      'treasure-item ' + (deposited ? 'deposited' : seen ? 'seen' : 'hidden-item');
    const name = seen ? getObjectLabel(t.n, lang) : '???';
    const badge = deposited
      ? lang === 'en' ? '✓ IN BUILDING' : '✓ 已入库'
      : t.isToting
      ? lang === 'en' ? '• CARRYING' : '• 携带中'
      : seen
      ? lang === 'en' ? '• FOUND' : '• 已发现'
      : '—';
    const nameSpan = document.createElement('span');
    nameSpan.textContent = name;
    const badgeSpan = document.createElement('span');
    badgeSpan.textContent = badge;
    li.appendChild(nameSpan);
    li.appendChild(badgeSpan);
    tList.appendChild(li);
  }

  // Update SVG Auto-Map
  updateTopologyMap(snap);
}

// Direction offsets for intuitive spatial layout of discovered rooms
const DIR_VEC = {
  north: [0, -54],
  south: [0, 54],
  east: [68, 0],
  west: [-68, 0],
  ne: [54, -44],
  nw: [-54, -44],
  se: [54, 44],
  sw: [-54, 44],
  upward: [24, -56],
  d: [-24, 56],
  inward: [46, 28],
  out: [-46, -28],
  building: [68, 0],
  road: [-68, 0],
  downstream: [0, 54],
  upstream: [0, -54],
  depression: [0, 54],
  xyzzy: [95, 75],
  plugh: [-95, 75],
  plover: [95, -75],
};

function ensureRoomPos(roomId, edges) {
  if (mapPos.has(roomId)) return mapPos.get(roomId);
  if (roomId === 1) {
    const p = { x: 0, y: 0 };
    mapPos.set(1, p);
    return p;
  }
  // Place relative to a known neighbor edge
  let base = { x: 0, y: 0 };
  let vec = [56, 40];
  for (const e of edges) {
    if (e.to === roomId && mapPos.has(e.from)) {
      base = mapPos.get(e.from);
      vec = DIR_VEC[e.verb] || [58, 34];
      break;
    }
    if (e.from === roomId && mapPos.has(e.to)) {
      base = mapPos.get(e.to);
      const rev = DIR_VEC[e.verb];
      vec = rev ? [-rev[0], -rev[1]] : [-58, -34];
      break;
    }
  }
  let x = base.x + vec[0];
  let y = base.y + vec[1];

  // Nudge away from existing overlapping nodes
  for (let tries = 0; tries < 24; tries++) {
    let overlap = false;
    for (const [otherId, op] of mapPos.entries()) {
      if (otherId === roomId) continue;
      if (Math.hypot(op.x - x, op.y - y) < 34) {
        overlap = true;
        const angle = (tries * 1.15) + 0.4;
        x = base.x + vec[0] + Math.cos(angle) * (24 + tries * 4);
        y = base.y + vec[1] + Math.sin(angle) * (24 + tries * 4);
        break;
      }
    }
    if (!overlap) break;
  }
  const p = { x, y };
  mapPos.set(roomId, p);
  return p;
}

function updateTopologyMap(snap) {
  const rooms = snap.discoveredRooms;
  const edges = snap.discoveredEdges;
  $('valMapCount').textContent =
    lang === 'en' ? `${rooms.length} rooms` : `${rooms.length} 室`;

  for (const r of rooms) {
    ensureRoomPos(r, edges);
  }
  const cur = mapPos.get(snap.loc) || { x: 0, y: 0 };
  mapView.cx = cur.x;
  mapView.cy = cur.y;
  renderMapSvg(snap);
}

function renderMapSvg(snap = game.getSnapshot()) {
  const w = 440 / mapView.zoom;
  const h = 340 / mapView.zoom;
  elMapSvg.setAttribute(
    'viewBox',
    `${mapView.cx - w / 2} ${mapView.cy - h / 2} ${w} ${h}`
  );
  elMapSvg.innerHTML = '';

  const ns = 'http://www.w3.org/2000/svg';
  const drawnEdges = new Set();

  // Edges
  for (const e of snap.discoveredEdges) {
    const a = mapPos.get(e.from);
    const b = mapPos.get(e.to);
    if (!a || !b) continue;
    const key = e.from < e.to ? `${e.from}-${e.to}` : `${e.to}-${e.from}`;
    if (drawnEdges.has(key)) continue;
    drawnEdges.add(key);

    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', a.x);
    line.setAttribute('y1', a.y);
    line.setAttribute('x2', b.x);
    line.setAttribute('y2', b.y);
    line.setAttribute('class', 'map-edge');
    elMapSvg.appendChild(line);
  }

  // Nodes
  for (const rId of snap.discoveredRooms) {
    const p = mapPos.get(rId);
    if (!p) continue;
    const isCur = rId === snap.loc;
    const isBld = rId === 3;
    const isAbove = rId >= 1 && rId <= 8;

    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', p.x);
    circle.setAttribute('cy', p.y);
    circle.setAttribute('r', isCur ? 9 : isBld ? 7.5 : 6);
    let cls = 'map-node';
    if (isAbove) cls += ' aboveground';
    if (isBld) cls += ' building';
    if (isCur) cls += ' current';
    circle.setAttribute('class', cls);

    const labelStr = `#${rId} ${getRoomLabel(rId, lang)}`;
    circle.addEventListener('mouseenter', () => {
      elMapTooltip.textContent = labelStr;
    });
    elMapSvg.appendChild(circle);

    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', p.x);
    text.setAttribute('y', p.y + (isCur ? 19 : 16));
    text.setAttribute('class', 'map-label' + (isCur ? ' current' : ''));
    const shortLbl = getRoomLabel(rId, lang).split(' (')[0];
    text.textContent = shortLbl.length > 9 ? shortLbl.slice(0, 8) + '…' : shortLbl;
    elMapSvg.appendChild(text);
  }

  elMapTooltip.textContent = `#${snap.loc} ${getRoomLabel(snap.loc, lang)}`;
}

// ---- Autocomplete (Tab) — strictly neutral verbs & currently visible items (no puzzle spoilers) ----
function getAutocompleteCandidates() {
  const base = [
    'look', 'inventory', 'score', 'north', 'south', 'east', 'west', 'up', 'down',
    'enter', 'out', 'back', 'brief', 'help', 'info', 'save', 'load',
    'get', 'drop', 'unlock', 'lock', 'light', 'extinguish', 'wave', 'throw',
    'attack', 'kill', 'pour', 'fill', 'feed', 'eat', 'drink', 'read',
    '进建筑', '开灯', '关灯', '观察', '背包', '分数', '存档', '读档', '帮助', '说明',
  ];
  const dynamic = [];
  if (!game.isDark) {
    for (const o of game.objectsHere) {
      dynamic.push(...o.names);
      dynamic.push(`get ${o.names[0]}`);
    }
  }
  for (const o of game.inventory) {
    dynamic.push(...o.names);
    dynamic.push(`drop ${o.names[0]}`);
  }
  return [...new Set([...dynamic, ...base])];
}

function updateGhostHint() {
  const val = elInput.value;
  if (!val) {
    elGhost.textContent = '';
    return;
  }
  const lower = val.toLowerCase();
  const candidates = getAutocompleteCandidates();
  const match = candidates.find(
    (c) => c.toLowerCase().startsWith(lower) && c.toLowerCase() !== lower
  );
  elGhost.textContent = match ? val + match.slice(val.length) : '';
}

// ---- Save / Load Storage ----
function getSlotKey(slot) {
  return STORAGE_PREFIX + slot;
}

function saveToSlot(slot = 'auto') {
  const snap = game.getSnapshot();
  const payload = {
    savedAt: new Date().toISOString(),
    slot,
    summary: {
      score: snap.score,
      turns: snap.turns,
      loc: snap.loc,
      treasures: snap.treasuresDeposited,
    },
    gameState: game.serialize(),
    transcript: transcript.slice(-160),
    mapPos: Array.from(mapPos.entries()),
  };
  const ok = safeStorageSet(getSlotKey(slot), JSON.stringify(payload));
  if (!ok) {
    appendEntry({
      type: 'system',
      en: '[SAVE ERROR] Browser storage is unavailable (private mode or restricted WebView).',
      zh: '[存档失败] 当前浏览器环境限制了本地存储（如隐私模式或受限内置浏览器），建议改用顶栏“导出”保存记录。',
    });
    return false;
  }
  appendEntry({
    type: 'system',
    en: `[SAVED] Progress stored in slot "${slot}" (Score ${snap.score}/350, Turn ${snap.turns}).`,
    zh: `[已存档] 进度已保存至槽位「${slot}」（得分 ${snap.score}/350，回合 ${snap.turns}）。`,
  });
  return true;
}

function loadFromSlot(slot = 'auto') {
  const raw = safeStorageGet(getSlotKey(slot));
  if (!raw) {
    appendEntry({
      type: 'system',
      en: `[LOAD] No saved game found in slot "${slot}".`,
      zh: `[读档] 槽位「${slot}」中尚无存档记录（或当前浏览器禁用了本地存储）。`,
    });
    return false;
  }
  try {
    const payload = JSON.parse(raw);
    if (!payload || typeof payload !== 'object' || !payload.gameState) {
      throw new Error('Corrupted save payload');
    }
    game.deserialize(payload.gameState);
    mapPos.clear();
    if (Array.isArray(payload.mapPos)) {
      for (const [k, v] of payload.mapPos) {
        if (v && typeof v.x === 'number' && typeof v.y === 'number') {
          mapPos.set(Number(k), { x: v.x, y: v.y });
        }
      }
    }
    transcript = Array.isArray(payload.transcript) ? payload.transcript : [];
    rerenderAllTranscript();
    const sScore = Number(payload.summary?.score ?? game.computeScore(true).score);
    const sTurns = Number(payload.summary?.turns ?? game.turns);
    appendEntry({
      type: 'system',
      en: `[RESTORED] Loaded slot "${slot}" (Score ${sScore}/350, Turn ${sTurns}).`,
      zh: `[已读档] 已恢复槽位「${slot}」（得分 ${sScore}/350，回合 ${sTurns}）。`,
    });
    elHintBox.classList.add('hidden');
    updateAssistantPanel();
    return true;
  } catch (err) {
    appendEntry({
      type: 'system',
      en: `[ERROR] Failed to restore save: ${err.message}`,
      zh: `[错误] 读取存档失败：${err.message}`,
    });
    return false;
  }
}

function openSaveLoadModal(mode = 'save') {
  elModalTitle.textContent =
    mode === 'save'
      ? lang === 'en' ? 'SAVE GAME SLOTS' : '本地存档槽位'
      : lang === 'en' ? 'LOAD GAME SLOTS' : '读取本地存档';
  elModalBody.innerHTML = '';

  const slots = ['auto', 'slot1', 'slot2', 'slot3'];
  for (const slot of slots) {
    const raw = safeStorageGet(getSlotKey(slot));
    let metaText = lang === 'en' ? 'Empty slot' : '空槽位';
    let valid = false;
    if (raw) {
      try {
        const p = JSON.parse(raw);
        if (p && p.summary && p.gameState) {
          valid = true;
          const dt = new Date(p.savedAt).toLocaleString();
          const sc = Number(p.summary.score) || 0;
          const tr = Number(p.summary.turns) || 0;
          const lc = Number(p.summary.loc) || 1;
          metaText =
            lang === 'en'
              ? `Score ${sc}/350 · Turn ${tr} · Room #${lc} · ${dt}`
              : `得分 ${sc}/350 · ${tr} 回合 · ${getRoomLabel(lc, lang)} · ${dt}`;
        } else {
          metaText = lang === 'en' ? 'Corrupted save' : '存档已损坏';
        }
      } catch {
        metaText = lang === 'en' ? 'Corrupted save' : '存档已损坏';
      }
    }

    const row = document.createElement('div');
    row.className = 'slot-row';

    const info = document.createElement('div');
    info.className = 'slot-info';
    const titleWrap = document.createElement('div');
    const titleStrong = document.createElement('strong');
    titleStrong.textContent = slot.toUpperCase();
    titleWrap.appendChild(titleStrong);
    const metaDiv = document.createElement('div');
    metaDiv.className = 'slot-meta';
    metaDiv.textContent = metaText;
    info.appendChild(titleWrap);
    info.appendChild(metaDiv);

    const actions = document.createElement('div');
    actions.className = 'slot-actions';
    const actBtn = document.createElement('button');
    actBtn.className = 'ctrl-btn accent-btn';
    actBtn.textContent =
      mode === 'save'
        ? lang === 'en' ? 'Save' : '存入'
        : lang === 'en' ? 'Load' : '读取';
    actBtn.disabled = mode === 'load' && !valid;
    actBtn.addEventListener('click', () => {
      if (mode === 'save') saveToSlot(slot);
      else loadFromSlot(slot);
      closeModal();
    });
    actions.appendChild(actBtn);

    row.appendChild(info);
    row.appendChild(actions);
    elModalBody.appendChild(row);
  }
  elModalBackdrop.classList.remove('hidden');
}

function closeModal() {
  elModalBackdrop.classList.add('hidden');
  elInput.focus();
}

// ---- Export Transcript Log ----
function exportTranscript() {
  const lines = [ASCII_BANNER, ''];
  for (const item of transcript) {
    if (item.type === 'cmd') {
      lines.push(`\n> ${item.raw}  [#${item.turn}]`);
    } else if (item.type === 'game') {
      lines.push(renderTokens(item.tokens, lang));
    } else if (item.type === 'system') {
      lines.push(lang === 'en' ? item.en : item.zh);
    }
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `colossal-cave-1977-log-${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// ---- Core Command Submission ----
function submitCommand(rawText) {
  const raw = String(rawText || '').trim();
  if (!raw) return;

  playKeyClick(520, 0.02);
  cmdHistory.push(raw);
  historyCursor = cmdHistory.length;

  appendEntry({ type: 'cmd', raw, turn: game.turns + 1 });
  elHintBox.classList.add('hidden');

  const parsed = parseUserInput(raw);
  if (parsed.meta) {
    if (parsed.meta === 'save') {
      saveToSlot(parsed.arg || 'auto');
    } else if (parsed.meta === 'load') {
      loadFromSlot(parsed.arg || 'auto');
    } else if (parsed.meta === 'lang') {
      lang = parsed.arg;
      savePrefs();
      applyUiChrome();
      rerenderAllTranscript();
      updateAssistantPanel();
    }
    return;
  }

  if (parsed.words.length > 0) {
    const tokens = game.doCommand(parsed.words);
    if (tokens.length > 0) {
      appendEntry({ type: 'game', tokens }, true);
    }
  }
  updateAssistantPanel();
}

function startNewGame() {
  game = new AdventureGame();
  transcript = [];
  mapPos.clear();
  elHintBox.classList.add('hidden');
  rerenderAllTranscript();
  const introTokens = game.start();
  appendEntry({ type: 'game', tokens: introTokens }, true);
  updateAssistantPanel();
  elInput.focus();
}

// ---- Event Wiring ----
elForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = elInput.value;
  elInput.value = '';
  elGhost.textContent = '';
  submitCommand(val);
});

elInput.addEventListener('input', () => {
  playKeyClick(760, 0.01);
  updateGhostHint();
});

elInput.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    if (elGhost.textContent) {
      e.preventDefault();
      elInput.value = elGhost.textContent;
      elGhost.textContent = '';
    }
  } else if (e.key === 'ArrowUp') {
    if (cmdHistory.length > 0) {
      e.preventDefault();
      historyCursor = Math.max(0, historyCursor - 1);
      elInput.value = cmdHistory[historyCursor];
      updateGhostHint();
    }
  } else if (e.key === 'ArrowDown') {
    if (cmdHistory.length > 0) {
      e.preventDefault();
      historyCursor = Math.min(cmdHistory.length, historyCursor + 1);
      elInput.value = cmdHistory[historyCursor] || '';
      updateGhostHint();
    }
  }
});

// Keyboard shortcut F2 to toggle Assistant Drawer
window.addEventListener('keydown', (e) => {
  if (e.key === 'F2') {
    e.preventDefault();
    drawerOpen = !drawerOpen;
    applyUiChrome();
    if (drawerOpen) updateAssistantPanel();
  } else if (e.key === 'Escape' && !elModalBackdrop.classList.contains('hidden')) {
    closeModal();
  }
});

// Language buttons
document.querySelectorAll('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    lang = btn.dataset.lang;
    savePrefs();
    applyUiChrome();
    rerenderAllTranscript();
    updateAssistantPanel();
  });
});

// Theme buttons
document.querySelectorAll('[data-theme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    theme = btn.dataset.theme;
    savePrefs();
    applyUiChrome();
  });
});

$('btnDrawer').addEventListener('click', () => {
  drawerOpen = !drawerOpen;
  applyUiChrome();
  if (drawerOpen) updateAssistantPanel();
});

$('btnDrawerClose').addEventListener('click', () => {
  drawerOpen = false;
  applyUiChrome();
});

$('btnSound').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  savePrefs();
  applyUiChrome();
  if (soundEnabled) playKeyClick(640, 0.025);
});

$('btnSave').addEventListener('click', () => openSaveLoadModal('save'));
$('btnLoad').addEventListener('click', () => openSaveLoadModal('load'));
$('btnExport').addEventListener('click', exportTranscript);
$('btnModalClose').addEventListener('click', closeModal);
elModalBackdrop.addEventListener('click', (e) => {
  if (e.target === elModalBackdrop) closeModal();
});

$('btnReset').addEventListener('click', () => {
  const msg =
    lang === 'en'
      ? 'Start a brand-new adventure? Unsaved progress will be lost.'
      : '确定要重新开始一局全新的冒险吗？当前未存档的进度将会清空。';
  if (confirm(msg)) {
    startNewGame();
  }
});

$('btnQuickToggle').addEventListener('click', () => {
  elQuickBar.classList.toggle('minimized');
  $('btnQuickToggle').textContent = elQuickBar.classList.contains('minimized') ? '▴' : '▾';
});

$('btnGetHint').addEventListener('click', () => {
  elHintBox.textContent = getModernHint(game, lang);
  elHintBox.classList.remove('hidden');
});

// Map pan & zoom (Pointer Events for unified desktop mouse + mobile touch)
elMapViewport.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.map-controls')) return;
  isDraggingMap = true;
  elMapViewport.setPointerCapture?.(e.pointerId);
  dragStart = { x: e.clientX, y: e.clientY, cx: mapView.cx, cy: mapView.cy };
});
elMapViewport.addEventListener('pointermove', (e) => {
  if (!isDraggingMap) return;
  const dx = (e.clientX - dragStart.x) / mapView.zoom;
  const dy = (e.clientY - dragStart.y) / mapView.zoom;
  mapView.cx = dragStart.cx - dx;
  mapView.cy = dragStart.cy - dy;
  renderMapSvg();
});
const stopMapDrag = (e) => {
  if (!isDraggingMap) return;
  isDraggingMap = false;
  try {
    elMapViewport.releasePointerCapture?.(e.pointerId);
  } catch {
    // ignore
  }
};
elMapViewport.addEventListener('pointerup', stopMapDrag);
elMapViewport.addEventListener('pointercancel', stopMapDrag);

elMapViewport.addEventListener('wheel', (e) => {
  e.preventDefault();
  const factor = e.deltaY > 0 ? 0.9 : 1.1;
  mapView.zoom = Math.max(0.45, Math.min(2.4, mapView.zoom * factor));
  renderMapSvg();
});
$('btnMapZoomIn').addEventListener('click', () => {
  mapView.zoom = Math.min(2.4, mapView.zoom * 1.25);
  renderMapSvg();
});
$('btnMapZoomOut').addEventListener('click', () => {
  mapView.zoom = Math.max(0.45, mapView.zoom * 0.8);
  renderMapSvg();
});
$('btnMapCenter').addEventListener('click', () => {
  mapView.zoom = 1;
  updateTopologyMap(game.getSnapshot());
});

// Mobile WebView virtual keyboard adaptation (iOS Safari / Android / GCORES App)
if (window.visualViewport) {
  const syncViewportHeight = () => {
    const chassis = $('chassis');
    if (chassis) {
      chassis.style.height = `${window.visualViewport.height}px`;
      scrollToBottom();
    }
  };
  window.visualViewport.addEventListener('resize', syncViewportHeight);
}

// Clicking terminal focuses input
elOutput.addEventListener('click', () => {
  if (window.getSelection().toString() === '') {
    elInput.focus();
  }
});

// ---- Boot ----
loadPrefs();
applyUiChrome();
startNewGame();
