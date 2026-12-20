// Gentle, spoiler-free modern hint engine (zero score penalty!)
// Only shown if the player actively opens the optional Modern Assistant Drawer.

import { OBJ } from './game.js';

export function getModernHint(game, lang = 'zh') {
  const loc = game.loc;
  const o = game.objects;

  const pick = (zh, en) => (lang === 'en' ? en : lang === 'bilingual' ? `${zh}\n[${en}]` : zh);

  if (game.pendingYesNo) {
    return pick(
      '当前有一个待确认的是/否问题，请输入 Y / N（或 是 / 否）。若在开局界面想冲击 350 满分，请回答 N（跳过原版说明避免扣 5 分）。',
      'Answer the pending Yes/No prompt (Y/N). Answering N to initial instructions preserves the 5 points needed for 350/350.'
    );
  }

  if (game.isDone) {
    return pick(
      '本次冒险已结束！你可以点击顶栏“新游戏”重新挑战，或尝试冲击 350/350 大宗师满分。',
      'Your adventure has ended! Start a New Game anytime to aim for 350/350 Grandmaster.'
    );
  }

  // Endgame Repository
  if (game.isClosed) {
    if (o[OBJ.ROD2].prop < 0) {
      return pick(
        '【终局提示】仔细观察宝库西南端（SW）角落里的那捆“黑棒”（与东北端的星标魔棒不同），试试拾取它（GET ROD）并思索它真正的用途！注意千万别吵醒东北端的矮人，也别打破巨镜。',
        '[Endgame] Look closely at the SW end of the Repository: one bundle of black rods has a rusty MARK (not a star). Try taking it, and remember where the dwarves are sleeping.'
      );
    }
    if (o[OBJ.ROD2].isToting) {
      return pick(
        '【终局提示】你手里这根黑棒其实是炸药！把它放在矮人熟睡的东北端（NE），然后自己撤退到西南端（SW），再使用 BLAST / 爆破！',
        '[Endgame] That rod with a rusty mark is dynamite! Drop it at the NE end (with the dwarves), retreat safely to the SW end, and BLAST!'
      );
    }
    if (o[OBJ.ROD2].rooms.includes(115) && loc === 115) {
      return pick(
        '【终局提示】炸药已经就位在东北端，现在先往西南端（SW）退避到安全距离，再执行 BLAST / 爆破！',
        '[Endgame] Dynamite is set at the NE end. Move to the SW end first so you are safely away from the blast, then type BLAST!'
      );
    }
    if (o[OBJ.ROD2].rooms.includes(115) && loc === 116) {
      return pick(
        '【终局提示】万事俱备！输入 BLAST 或 爆破，炸开通往总办公室的大门，拿下 350/350 满分！',
        '[Endgame] Everything is in position! Type BLAST to blow the wall and claim 350/350!'
      );
    }
    return pick(
      '【终局提示】炸药应放在东北端（NE），你本人站在西南端（SW）引爆（BLAST）。',
      '[Endgame] Place the dynamite rod at the NE end, move to the SW end, and type BLAST.'
    );
  }

  // Cave closing
  if (game.isClosing) {
    return pick(
      '洞窟即将关闭！此时地面出口已封闭，留在洞窟内继续走动或等待（WAIT）几个回合，就会被传送进传奇的“终局宝库”。',
      'The cave is closing! Surface exits are sealed. Wait or wander a few turns underground to be transported to the Repository endgame.'
    );
  }

  // Dark warning
  if (game.isDark) {
    return pick(
      '四周漆黑一片，摸黑移动有 35% 概率摔死！请立刻点亮提灯（ON / 开灯），或先去地上砖石建筑里拿黄铜提灯。',
      'It is pitch dark — moving risks falling into a pit! Light your brass lamp (ON), or fetch it from the Brick Building.'
    );
  }

  // Aboveground early game
  if (loc >= 1 && loc <= 8) {
    if (!o[OBJ.LAMP].isToting && o[OBJ.LAMP].rooms.includes(3)) {
      return pick(
        '先走进道路尽头的砖石建筑（ENTER / 进建筑），那里有进洞必备的四件基础补给：黄铜提灯、钥匙、食物和水瓶。',
        'Enter the small brick building first to collect essential supplies: brass lamp, keys, food, and bottle of water.'
      );
    }
    if (loc === 8 && o[OBJ.GRATE].prop === 0) {
      return pick(
        '脚下铁栅栏锁着。用从井房拿到的钥匙解锁（UNLOCK GRATE / 解锁栅栏），然后向下（D / 下）进入巨洞！',
        'The steel grate is locked. Unlock it with your keys (UNLOCK GRATE), then go DOWN into Colossal Cave!'
      );
    }
    return pick(
      '沿着溪流向下游（S / 南）探索，可以找到通往地下巨洞的铁栅栏凹地；随时可以输入 BUILDING / 建筑 快速返回井房存放宝藏。',
      'Follow the stream south to find the steel grate entrance. Remember: deposit all 15 treasures inside the Brick Building for full points.'
    );
  }

  // Bird chamber
  if (loc === 13 && o[OBJ.BIRD].rooms.includes(13)) {
    if (o[OBJ.ROD].isToting) {
      return pick(
        '小鸟非常害怕你手里的黑魔棒！先把黑魔棒放下（DROP ROD），用柳条鸟笼抓起小鸟（GET BIRD），再把黑魔棒捡起来。',
        'The little bird is terrified of the black rod! Drop the rod first, catch the bird (with the wicker cage), then pick the rod back up.'
      );
    }
    if (!o[OBJ.CAGE].isToting) {
      return pick(
        '想带走小鸟需要先去鹅卵石通道（Cobble Crawl）捡起柳条鸟笼（Cage）。',
        'You need the wicker cage from Cobble Crawl to carry the little bird.'
      );
    }
  }

  // Snake in Hall of Mountain King
  if (loc === 19 && o[OBJ.SNAKE].rooms.includes(19)) {
    return pick(
      '武力对付不了绿巨蛇！还记得鸣鸟厅那只小鸟吗？带着笼中小鸟来到山王大厅，把它放出来（DROP BIRD / 放飞小鸟）看看奇迹！',
      'You cannot fight the giant green snake! Bring the caged little bird here and release it (DROP BIRD).'
    );
  }

  // Fissure
  if ((loc === 17 || loc === 27) && o[OBJ.FISSURE].prop === 0) {
    return pick(
      '裂隙太宽跳不过去。试试在裂隙边挥动从碎屑室拿到的星标黑魔棒（WAVE ROD / 挥魔棒）！',
      'The fissure is too wide to jump. Try waving the black rod (WAVE ROD) from the Debris Room!'
    );
  }

  // Gold nugget room
  if (loc === 18 && o[OBJ.GOLD].isToting) {
    return pick(
      '带着沉重的金块无法爬上雾之大厅的粗石阶！还记得碎屑室或 Y2 的魔法词（XYZZY / PLUGH）吗？或者往雾之大厅深处寻找其他通道。',
      'You cannot carry the heavy gold nugget up the rough stone steps! Find another exit or use a magic word like XYZZY / PLUGH.'
    );
  }

  // West Pit / Plant
  if (loc === 25 && o[OBJ.PLANT].prop < 4) {
    return pick(
      '这株小植物渴得要命！给它浇两次水（POUR WATER / 倒水；第二次需要再去有水的地方把瓶子灌满），它就能长成直通上方洞口的参天魔豆藤（CLIMB）！',
      'The plant needs water — TWICE! Pour water on it, refill your bottle at a stream/well, and water it a second time so you can CLIMB it.'
    );
  }

  // Rusty door
  if (loc === 94 && o[OBJ.DOOR].prop === 0) {
    return pick(
      '这扇厚重铁门彻底锈死了！去双井室东竖井（East Pit）底部灌一瓶油（FILL BOTTLE），回来倒在门上（POUR OIL / 倒油）就能润滑打开。',
      'The massive iron door is rusted shut! Fill your bottle with oil at the bottom of the East Pit (Twopit Room) and POUR OIL here.'
    );
  }

  // Dragon
  if ((loc === 119 || loc === 120 || loc === 121) && o[OBJ.DRAGON].prop === 0) {
    return pick(
      '这是 1977 年最著名的文字冒险冷笑话谜题：输入 KILL DRAGON / 杀巨龙，当系统反问“用什么打？就凭你赤手空拳？”时，大胆回答 YES / 是！',
      'Classic 1977 gag puzzle: type KILL DRAGON. When asked "With what? Your bare hands?", boldly answer YES!'
    );
  }

  // Giant Clam
  if (o[OBJ.CLAM].rooms.includes(loc)) {
    return pick(
      '巨蛤的壳紧闭着，徒手撬不开。把瀑布溶洞里的镶宝三叉戟（Trident）带在身上，在地上直接撬开巨蛤（OPEN CLAM），珍珠会滚落到下方的盲巷（Cul-de-Sac）！',
      'Put the giant clam on the ground and open it while carrying the Jeweled Trident (from the Waterfall Cavern). Then check the Cul-de-Sac below!'
    );
  }

  // Ming Vase
  if (o[OBJ.VASE].isToting && loc === 3 && !o[OBJ.PILLOW].rooms.includes(3)) {
    return pick(
      '千万别直接把明代花瓶丢在井房硬地上——它会摔碎！先去“软室”（Soft Room）拿来天鹅绒枕头（Velvet Pillow）垫在井房地上，再放下花瓶！',
      'Do NOT drop the Ming Vase directly on the hard floor — it will shatter! Bring the Velvet Pillow from the Soft Room to the Building first.'
    );
  }

  // Alcove / Plover Room
  if (loc === 99 || loc === 100) {
    return pick(
      '凹龛与鸻鸟翡翠室之间的缝隙极窄，只能空手或仅携带绿宝石挤过去！不过，如果站在翡翠室（Plover Room）里喊出魔法词 PLOVER，你可以带着提灯直接瞬移往返 Y2，从而把光明带入黑暗室拿到铂金金字塔！',
      'The tight tunnel only allows empty hands or just the Emerald. Hint: try saying PLOVER to teleport between Y2 and the Plover Room (allowing you to bring your lamp into the Dark-Room!).'
    );
  }

  // Troll bridge
  if ((loc === 117 || loc === 122) && o[OBJ.TROLL].rooms.includes(loc)) {
    return pick(
      '巨魔要一件宝藏才肯让你过桥。一个小技巧：把“金蛋”扔给巨魔（THROW EGGS），过桥后再用巨人厅墙上的咒语 FEE / FIE / FOE / FOO 把金蛋变回巨人厅！而且千万别带着熊过桥（桥会塌），要在桥头直接放熊（DROP BEAR）吓跑巨魔！',
      'Throw a treasure (e.g., Golden Eggs) to cross — you can summon the Eggs back to the Giant Room later with FEE FIE FOE FOO! Also: never cross the bridge with the bear following; DROP BEAR right in front of the troll to scare him off.'
    );
  }

  // Bear room
  if (loc === 130 && o[OBJ.BEAR].prop === 0) {
    return pick(
      '先给洞熊喂食物（FEED BEAR / 喂熊）让它温顺下来，再用钥匙解开黄金锁链（UNLOCK CHAIN），就能同时带走黄金锁链和温顺的洞熊！',
      'Feed the ferocious bear your tasty food (FEED BEAR), then UNLOCK CHAIN with your keys to claim both the Golden Chain and a friendly bear escort.'
    );
  }

  // Witt's End
  if (loc === 108) {
    return pick(
      '维特尽头有两个秘密：① 把《今日洞穴探险》杂志丢在这里（DROP MAGAZINE）可获得隐藏的 +1 分（冲刺 350 满分必备！）；② 要离开这里，反复往东/南/北等非西方方向尝试即可（原版有 5% 概率离开）。',
      'Two secrets of Witt\'s End: (1) Drop the "Spelunker Today" magazine here for the hidden +1 point needed for 350/350! (2) Keep trying non-WEST directions (5% exit chance each try) to escape.'
    );
  }

  // Lamp getting low
  if (game.lampTurns <= 60 && o[OBJ.BATTERIES].prop === 0) {
    return pick(
      '提灯电量偏低！异形迷宫（All Different Maze）深处的死胡同里有一台自动贩卖机，带上硬币（Coins）投进去可以换全新电池（+2500 回合电量）——不过注意投入硬币会损失硬币宝藏分数，若冲刺 350 满分建议合理规划路线或在亮处关灯省电！',
      'Lamp power is getting low! Turn OFF your lamp in naturally lit rooms to conserve battery. (Note: buying batteries with Coins at the vending machine sacrifices the Coins treasure score, so for 350/350 conserve lamp turns!)'
    );
  }

  // General progress hint
  const sc = game.computeScore(true);
  if (sc.treasuresDeposited < 15) {
    return pick(
      `当前已发现 ${sc.treasuresFound}/15 件宝藏，已安全存回砖石建筑 ${sc.treasuresDeposited}/15 件。别忘了：① 遇到海盗后去同形迷宫找宝箱；② 在维特尽头丢下杂志拿 +1 分；③ 集齐全部 15 件宝藏后留在洞内等待关闭，开启终局宝库！`,
      `Progress: ${sc.treasuresFound}/15 treasures found, ${sc.treasuresDeposited}/15 deposited in the Building. Remember: track the Pirate's chest in the All-Alike Maze, drop the magazine at Witt's End (+1), and wait underground after finding all 15 treasures for the Repository endgame!`
    );
  }

  return pick(
    '你已经集齐全部 15 件宝藏！如果尚未在维特尽头丢下《今日洞穴探险》杂志请先去拿那最后 1 分，然后进入洞窟深处（雾之大厅及以后，非 Y2）走动几回合即可触发“洞窟即将关闭”终局倒计时！',
    'All 15 treasures are safely deposited! Make sure the magazine is dropped at Witt\'s End (+1), then move around underground (beyond Hall of Mists, not at Y2) to trigger the Cave Closing endgame!'
  );
}
