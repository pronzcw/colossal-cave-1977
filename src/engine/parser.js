// Bilingual (EN + ZH) Command Parser & Structured Output Renderer
// Supports authentic 1977 English 1-2 word commands, standard shorthands,
// AND natural Chinese commands (with or without spaces) + mixed bilingual input.

import { ADVENT_DATA } from '../data/advent-data.js';
import { ZH_CN } from '../data/zh-cn.js';

// Exact whole-phrase Chinese shortcuts -> canonical English word array
const ZH_PHRASE_MAP = new Map([
  // Yes/No
  ['是', ['yes']],
  ['是的', ['yes']],
  ['要', ['yes']],
  ['好', ['yes']],
  ['好的', ['yes']],
  ['确定', ['yes']],
  ['否', ['no']],
  ['不', ['no']],
  ['不要', ['no']],
  ['不用', ['no']],
  ['算了', ['no']],

  // Directions & Travel
  ['北', ['n']],
  ['向北', ['n']],
  ['往北', ['n']],
  ['北边', ['n']],
  ['北方', ['n']],
  ['南', ['s']],
  ['向南', ['s']],
  ['往南', ['s']],
  ['南边', ['s']],
  ['南方', ['s']],
  ['东', ['e']],
  ['向东', ['e']],
  ['往东', ['e']],
  ['东边', ['e']],
  ['东方', ['e']],
  ['西', ['w']],
  ['向西', ['w']],
  ['往西', ['w']],
  ['西边', ['w']],
  ['西方', ['w']],
  ['东北', ['ne']],
  ['向东北', ['ne']],
  ['往东北', ['ne']],
  ['东南', ['se']],
  ['向东南', ['se']],
  ['往东南', ['se']],
  ['西南', ['sw']],
  ['向西南', ['sw']],
  ['往西南', ['sw']],
  ['西北', ['nw']],
  ['向西北', ['nw']],
  ['往西北', ['nw']],
  ['上', ['u']],
  ['向上', ['u']],
  ['往上', ['u']],
  ['上去', ['u']],
  ['上来', ['u']],
  ['下', ['d']],
  ['向下', ['d']],
  ['往下', ['d']],
  ['下去', ['d']],
  ['下来', ['d']],
  ['进', ['in']],
  ['进去', ['in']],
  ['进入', ['in']],
  ['向内', ['in']],
  ['里面', ['in']],
  ['出', ['out']],
  ['出去', ['out']],
  ['出来', ['out']],
  ['离开', ['out']],
  ['外面', ['out']],
  ['返回', ['back']],
  ['回去', ['back']],
  ['退回', ['back']],
  ['原路返回', ['back']],
  ['前进', ['forward']],
  ['继续', ['forward']],
  ['左', ['left']],
  ['向左', ['left']],
  ['右', ['right']],
  ['向右', ['right']],
  ['爬', ['climb']],
  ['攀爬', ['climb']],
  ['爬藤', ['climb']],
  ['爬魔豆', ['climb']],
  ['爬植物', ['climb']],
  ['跳', ['jump']],
  ['跃过', ['jump']],
  ['跨过', ['cross']],
  ['过桥', ['cross']],
  ['穿过', ['across']],
  ['匍匐', ['crawl']],
  ['爬行', ['crawl']],

  // Landmarks (travel words)
  ['道路', ['road']],
  ['大路', ['road']],
  ['山坡', ['hill']],
  ['建筑', ['building']],
  ['砖房', ['building']],
  ['井房', ['building']],
  ['房子', ['building']],
  ['进建筑', ['building']],
  ['进井房', ['building']],
  ['进房子', ['building']],
  ['去建筑', ['building']],
  ['森林', ['forest']],
  ['树林', ['forest']],
  ['溪谷', ['valley']],
  ['山谷', ['valley']],
  ['上游', ['upstream']],
  ['逆流', ['upstream']],
  ['下游', ['downstream']],
  ['顺流', ['downstream']],
  ['小溪', ['stream']],
  ['溪流', ['stream']],
  ['沟壑', ['gully']],
  ['岩缝', ['slit']],
  ['裂缝', ['crack']],
  ['凹地', ['depression']],
  ['洼地', ['depression']],
  ['入口', ['entrance']],
  ['地面', ['surface']],
  ['地上', ['surface']],
  ['洞窟', ['cave']],
  ['山洞', ['cave']],
  ['碎屑室', ['debris']],
  ['鹅卵石', ['cobble']],
  ['峡谷', ['canyon']],
  ['大厅', ['hall']],
  ['通道', ['passage']],
  ['隧道', ['tunnel']],
  ['洞口', ['hole']],
  ['竖井', ['pit']],
  ['深坑', ['pit']],
  ['穹顶', ['dome']],
  ['台阶', ['steps']],
  ['石阶', ['steps']],
  ['巨石板室', ['slab']],
  ['石板室', ['slab']],
  ['百衲洞', ['bedquilt']],
  ['东方室', ['oriental']],
  ['壁画室', ['oriental']],
  ['瀑布', ['cavern']],
  ['溶洞', ['cavern']],
  ['贝壳室', ['shell']],
  ['蓄水池', ['reservoir']],
  ['水库', ['reservoir']],
  ['黑暗室', ['dark']],
  ['巨人厅', ['giant']],
  ['荒室', ['barren']],
  ['荒芜室', ['barren']],
  ['岔口', ['fork']],
  ['岔路', ['fork']],
  ['绝景', ['view']],
  ['办公室', ['office']],
  ['总办公室', ['office']],
  ['主办公室', ['office']],

  // Quick single-action phrases
  ['看', ['look']],
  ['观察', ['look']],
  ['查看', ['look']],
  ['环顾', ['look']],
  ['四周', ['look']],
  ['检查', ['look']],
  ['背包', ['inventory']],
  ['物品', ['inventory']],
  ['物品栏', ['inventory']],
  ['身上', ['inventory']],
  ['查看背包', ['inventory']],
  ['分数', ['score']],
  ['得分', ['score']],
  ['计分', ['score']],
  ['查看分数', ['score']],
  ['帮助', ['help']],
  ['求助', ['help']],
  ['说明', ['info']],
  ['规则', ['info']],
  ['简略', ['brief']],
  ['简略模式', ['brief']],
  ['等待', ['nothing']],
  ['原地等待', ['nothing']],
  ['发呆', ['nothing']],
  ['退出', ['quit']],
  ['放弃', ['quit']],
  ['结束', ['quit']],
  ['营业时间', ['hours']],
  ['开放时间', ['hours']],
  ['开灯', ['light', 'lamp']],
  ['点灯', ['light', 'lamp']],
  ['点亮', ['light', 'lamp']],
  ['点亮提灯', ['light', 'lamp']],
  ['打开提灯', ['light', 'lamp']],
  ['关灯', ['extinguish', 'lamp']],
  ['熄灯', ['extinguish', 'lamp']],
  ['熄灭', ['extinguish', 'lamp']],
  ['熄灭提灯', ['extinguish', 'lamp']],
  ['关闭提灯', ['extinguish', 'lamp']],
  ['开锁', ['unlock']],
  ['解锁', ['unlock']],
  ['上锁', ['lock']],
  ['浇水', ['pour', 'water']],
  ['倒水', ['pour', 'water']],
  ['浇魔豆', ['pour', 'water']],
  ['浇植物', ['pour', 'water']],
  ['倒油', ['pour', 'oil']],
  ['上油', ['pour', 'oil']],
  ['涂油', ['pour', 'oil']],
  ['润滑铁门', ['pour', 'oil']],
  ['给门上油', ['pour', 'oil']],
  ['装水', ['fill', 'bottle']],
  ['灌水', ['fill', 'bottle']],
  ['打水', ['fill', 'bottle']],
  ['装油', ['fill', 'bottle']],
  ['灌油', ['fill', 'bottle']],
  ['装满', ['fill', 'bottle']],
  ['装满瓶子', ['fill', 'bottle']],
  ['喝水', ['drink', 'water']],
  ['吃干粮', ['eat', 'food']],
  ['吃食物', ['eat', 'food']],
  ['吃饭', ['eat', 'food']],
  ['爆破', ['blast']],
  ['引爆', ['blast']],
  ['炸墙', ['blast']],
  ['炸', ['blast']],
  ['挖', ['dig']],
  ['挖掘', ['dig']],
  ['游泳', ['swim']],
  ['迷路', ['lost']],
  ['放飞小鸟', ['drop', 'bird']],
  ['放出小鸟', ['drop', 'bird']],
  ['释放小鸟', ['drop', 'bird']],
  ['释放熊', ['drop', 'bear']],
  ['放出洞熊', ['drop', 'bear']],
  ['放出熊', ['drop', 'bear']],
  ['解开熊', ['unlock', 'chain']],
  ['解开锁链', ['unlock', 'chain']],
  ['解锁链', ['unlock', 'chain']],
  ['撬开巨蛤', ['open', 'clam']],
  ['打开巨蛤', ['open', 'clam']],
  ['开巨蛤', ['open', 'clam']],
  ['撬开牡蛎', ['open', 'oyster']],
  ['投币', ['drop', 'coins']],
  ['投入硬币', ['drop', 'coins']],
  ['投硬币', ['drop', 'coins']],
  ['投金币', ['drop', 'coins']],
  ['挥魔棒', ['wave', 'rod']],
  ['挥动魔棒', ['wave', 'rod']],
  ['拿一切', ['get']],
]);

// Chinese Verbs (ordered longest-first for greedy prefix matching)
const ZH_VERBS = [
  ['捡起', 'get'],
  ['拾取', 'get'],
  ['拿起', 'get'],
  ['抓住', 'get'],
  ['捕捉', 'get'],
  ['抓起', 'get'],
  ['带走', 'get'],
  ['拿走', 'get'],
  ['拿', 'get'],
  ['捡', 'get'],
  ['拾', 'get'],
  ['抓', 'get'],
  ['放下', 'drop'],
  ['丢下', 'drop'],
  ['丢弃', 'drop'],
  ['扔下', 'drop'],
  ['放飞', 'drop'],
  ['释放', 'drop'],
  ['投入', 'drop'],
  ['放', 'drop'],
  ['丢', 'drop'],
  ['投掷', 'throw'],
  ['甩出', 'throw'],
  ['掷出', 'throw'],
  ['扔出', 'throw'],
  ['扔给', 'throw'],
  ['交给', 'throw'],
  ['扔', 'throw'],
  ['掷', 'throw'],
  ['打开', 'unlock'],
  ['解锁', 'unlock'],
  ['开锁', 'unlock'],
  ['解开', 'unlock'],
  ['撬开', 'unlock'],
  ['开', 'unlock'],
  ['关闭', 'lock'],
  ['上锁', 'lock'],
  ['锁上', 'lock'],
  ['锁住', 'lock'],
  ['锁', 'lock'],
  ['点亮', 'light'],
  ['点燃', 'light'],
  ['开启', 'light'],
  ['熄灭', 'extinguish'],
  ['吹灭', 'extinguish'],
  ['挥动', 'wave'],
  ['挥舞', 'wave'],
  ['摇晃', 'wave'],
  ['挥', 'wave'],
  ['攻击', 'attack'],
  ['杀死', 'attack'],
  ['干掉', 'attack'],
  ['砍死', 'attack'],
  ['击杀', 'attack'],
  ['斩杀', 'attack'],
  ['杀', 'attack'],
  ['打', 'attack'],
  ['砍', 'attack'],
  ['倒出', 'pour'],
  ['浇灌', 'pour'],
  ['倒入', 'pour'],
  ['倒', 'pour'],
  ['浇', 'pour'],
  ['装满', 'fill'],
  ['灌满', 'fill'],
  ['装', 'fill'],
  ['灌', 'fill'],
  ['喂食', 'feed'],
  ['喂给', 'feed'],
  ['喂', 'feed'],
  ['阅读', 'read'],
  ['查看', 'read'],
  ['读', 'read'],
  ['砸碎', 'break'],
  ['打碎', 'break'],
  ['打破', 'break'],
  ['敲碎', 'break'],
  ['砸', 'break'],
  ['叫醒', 'wake'],
  ['唤醒', 'wake'],
  ['惊醒', 'wake'],
  ['捅醒', 'wake'],
  ['安抚', 'calm'],
  ['驯服', 'calm'],
  ['擦拭', 'rub'],
  ['摩擦', 'rub'],
  ['擦', 'rub'],
  ['吃掉', 'eat'],
  ['吃', 'eat'],
  ['喝掉', 'drink'],
  ['喝', 'drink'],
  ['寻找', 'find'],
  ['找', 'find'],
  ['念出', 'say'],
  ['说出', 'say'],
  ['念', 'say'],
  ['说', 'say'],
  ['进入', 'enter'],
  ['前往', 'walk'],
  ['走向', 'walk'],
  ['去', 'walk'],
  ['走', 'walk'],
  ['爆破', 'blast'],
  ['引爆', 'blast'],
];

// Chinese Nouns & Targets (ordered longest-first)
const ZH_NOUNS = [
  ['黄铜提灯', 'lamp'],
  ['铜提灯', 'lamp'],
  ['提灯', 'lamp'],
  ['手电', 'lamp'],
  ['灯', 'lamp'],
  ['一串钥匙', 'keys'],
  ['钥匙', 'keys'],
  ['铁栅栏', 'grate'],
  ['钢栅栏', 'grate'],
  ['栅栏', 'grate'],
  ['柳条鸟笼', 'cage'],
  ['柳条笼', 'cage'],
  ['鸟笼', 'cage'],
  ['笼子', 'cage'],
  ['黑色魔棒', 'rod'],
  ['黑色雷管', 'rod'],
  ['黑魔棒', 'rod'],
  ['魔棒', 'rod'],
  ['黑棒', 'rod'],
  ['棒子', 'rod'],
  ['炸药', 'rod'],
  ['小鸟', 'bird'],
  ['鸟', 'bird'],
  ['生锈铁门', 'door'],
  ['锈铁门', 'door'],
  ['铁门', 'door'],
  ['门', 'door'],
  ['天鹅绒枕头', 'pillow'],
  ['绒枕头', 'pillow'],
  ['枕头', 'pillow'],
  ['绿巨蛇', 'snake'],
  ['大蛇', 'snake'],
  ['巨蛇', 'snake'],
  ['毒蛇', 'snake'],
  ['蛇', 'snake'],
  ['大裂隙', 'fissure'],
  ['裂隙', 'fissure'],
  ['石碑', 'tablet'],
  ['大蛤蜊', 'clam'],
  ['巨蛤', 'clam'],
  ['蛤蜊', 'clam'],
  ['蛤', 'clam'],
  ['大牡蛎', 'oyster'],
  ['巨牡蛎', 'oyster'],
  ['牡蛎', 'oyster'],
  ['今日洞穴探险', 'magazine'],
  ['杂志', 'magazine'],
  ['小矮人', 'dwarf'],
  ['矮人', 'dwarf'],
  ['飞刀', 'knife'],
  ['小刀', 'knife'],
  ['刀', 'knife'],
  ['美味干粮', 'food'],
  ['干粮', 'food'],
  ['食物', 'food'],
  ['口粮', 'food'],
  ['小玻璃瓶', 'bottle'],
  ['玻璃瓶', 'bottle'],
  ['水瓶', 'bottle'],
  ['空瓶', 'bottle'],
  ['瓶子', 'bottle'],
  ['瓶', 'bottle'],
  ['溪水', 'water'],
  ['清水', 'water'],
  ['水', 'water'],
  ['润滑油', 'oil'],
  ['石油', 'oil'],
  ['油', 'oil'],
  ['大镜子', 'mirror'],
  ['双面镜', 'mirror'],
  ['巨镜', 'mirror'],
  ['镜子', 'mirror'],
  ['魔豆藤', 'plant'],
  ['巨藤', 'plant'],
  ['魔豆', 'plant'],
  ['植物', 'plant'],
  ['钟乳石', 'stalactite'],
  ['黑影', 'shadow'],
  ['矮人小斧', 'axe'],
  ['小斧头', 'axe'],
  ['斧头', 'axe'],
  ['小斧', 'axe'],
  ['斧', 'axe'],
  ['壁画', 'drawings'],
  ['海盗', 'pirate'],
  ['绿巨龙', 'dragon'],
  ['巨龙', 'dragon'],
  ['恶龙', 'dragon'],
  ['龙', 'dragon'],
  ['大裂谷', 'chasm'],
  ['深渊', 'chasm'],
  ['木桥', 'chasm'],
  ['桥', 'chasm'],
  ['巨魔', 'troll'],
  ['洞熊', 'bear'],
  ['巨熊', 'bear'],
  ['熊', 'bear'],
  ['留言', 'message'],
  ['信息', 'message'],
  ['火山', 'volcano'],
  ['间歇泉', 'geyser'],
  ['自动贩卖机', 'machine'],
  ['贩卖机', 'machine'],
  ['机器', 'machine'],
  ['全新电池', 'batteries'],
  ['新电池', 'batteries'],
  ['电池', 'batteries'],
  ['地毯', 'carpet'],
  ['青苔', 'moss'],
  // 15 Treasures
  ['大金块', 'gold'],
  ['金块', 'gold'],
  ['黄金', 'gold'],
  ['璀璨钻石', 'diamonds'],
  ['钻石', 'diamonds'],
  ['大银锭', 'silver'],
  ['银锭', 'silver'],
  ['银条', 'silver'],
  ['珍稀珠宝', 'jewelry'],
  ['珠宝', 'jewelry'],
  ['古董金币', 'coins'],
  ['珍稀硬币', 'coins'],
  ['金币', 'coins'],
  ['硬币', 'coins'],
  ['海盗宝箱', 'chest'],
  ['宝箱', 'chest'],
  ['箱子', 'chest'],
  ['金蛋巢', 'eggs'],
  ['金蛋', 'eggs'],
  ['鸟巢', 'eggs'],
  ['镶宝三叉戟', 'trident'],
  ['三叉戟', 'trident'],
  ['明代花瓶', 'vase'],
  ['花瓶', 'vase'],
  ['碎瓷片', 'shards'],
  ['蛋形绿宝石', 'emerald'],
  ['绿宝石', 'emerald'],
  ['翡翠', 'emerald'],
  ['铂金金字塔', 'platinum'],
  ['白金金字塔', 'platinum'],
  ['金字塔', 'platinum'],
  ['铂金', 'platinum'],
  ['莹润珍珠', 'pearl'],
  ['珍珠', 'pearl'],
  ['波斯地毯', 'rug'],
  ['波斯毯', 'rug'],
  ['珍稀香料', 'spices'],
  ['香料', 'spices'],
  ['黄金锁链', 'chain'],
  ['金锁链', 'chain'],
  ['锁链', 'chain'],
  ['金链', 'chain'],
  ['铁链', 'chain'],
  // Landmarks as targets after walk/enter
  ['砖石建筑', 'building'],
  ['建筑', 'building'],
  ['井房', 'building'],
  ['房子', 'building'],
  ['森林', 'forest'],
  ['溪谷', 'valley'],
  ['凹地', 'depression'],
  ['洼地', 'depression'],
  ['洞窟', 'cave'],
  ['碎屑室', 'debris'],
  ['巨石板室', 'slab'],
  ['东方室', 'oriental'],
  ['贝壳室', 'shell'],
  ['蓄水池', 'reservoir'],
  ['黑暗室', 'dark'],
  ['总办公室', 'office'],
  ['办公室', 'office'],
  ['北', 'n'],
  ['南', 's'],
  ['东', 'e'],
  ['西', 'w'],
  ['东北', 'ne'],
  ['东南', 'se'],
  ['西南', 'sw'],
  ['西北', 'nw'],
  ['上', 'u'],
  ['下', 'd'],
];

const EN_STOPWORDS = new Set(['the', 'a', 'an', 'to', 'at', 'with', 'in', 'into', 'on', 'of']);

function mapSingleToken(token) {
  const lower = token.toLowerCase();
  if (ZH_PHRASE_MAP.has(token)) {
    return ZH_PHRASE_MAP.get(token);
  }
  for (const [zh, en] of ZH_NOUNS) {
    if (token === zh) return [en];
  }
  for (const [zh, en] of ZH_VERBS) {
    if (token === zh) return [en];
  }
  return [lower];
}

/**
 * Parse raw user input (English, Chinese, or mixed) into:
 * - { meta: 'save'|'load'|'lang'|'help_ui'|'reset', arg?: string } for meta commands
 * - { words: string[] } for core 1977 engine commands
 */
export function parseUserInput(rawInput) {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) return { words: [] };

  // Strip common punctuation at ends
  const cleaned = trimmed
    .replace(/[。，！？、.!?,;；：:]+$/g, '')
    .replace(/^[。，！？、.!?,;；：:]+/g, '')
    .trim();
  if (!cleaned) return { words: [] };

  const lower = cleaned.toLowerCase();

  // Meta commands intercepted cleanly by shell/UI
  if (lower === 'save' || cleaned === '存档' || cleaned === '保存' || lower.startsWith('save ')) {
    const arg = cleaned.includes(' ') ? cleaned.split(/\s+/).slice(1).join(' ') : 'auto';
    return { meta: 'save', arg };
  }
  if (
    lower === 'load' ||
    lower === 'restore' ||
    cleaned === '读档' ||
    cleaned === '读取' ||
    cleaned === '载入' ||
    lower.startsWith('load ') ||
    lower.startsWith('restore ')
  ) {
    const arg = cleaned.includes(' ') ? cleaned.split(/\s+/).slice(1).join(' ') : 'auto';
    return { meta: 'load', arg };
  }
  if (lower === 'en' || lower === 'english' || cleaned === '英文' || cleaned === '英语') {
    return { meta: 'lang', arg: 'en' };
  }
  if (lower === 'zh' || lower === 'chinese' || cleaned === '中文' || cleaned === '汉语') {
    return { meta: 'lang', arg: 'zh' };
  }
  if (lower === 'bilingual' || lower === 'both' || cleaned === '双语' || cleaned === '中英对照') {
    return { meta: 'lang', arg: 'bilingual' };
  }

  // Exact Chinese phrase match first
  if (ZH_PHRASE_MAP.has(cleaned)) {
    return { words: [...ZH_PHRASE_MAP.get(cleaned)] };
  }

  // Handle "去/往/向 + 方位或地标"
  const stripPolite = cleaned
    .replace(/^(请|帮我|给我|我要|我想)/, '')
    .replace(/^(把|将)/, '')
    .trim();
  if (stripPolite !== cleaned && ZH_PHRASE_MAP.has(stripPolite)) {
    return { words: [...ZH_PHRASE_MAP.get(stripPolite)] };
  }

  // Check if whitespace-separated tokens (English, spaced Chinese, or mixed)
  if (/\s+/.test(stripPolite)) {
    const rawParts = stripPolite.split(/\s+/).filter(Boolean);
    // Special case: "turn on lamp" / "turn off lamp" / "pick up X" / "put down X"
    if (rawParts.length >= 2) {
      const p0 = rawParts[0].toLowerCase();
      const p1 = rawParts[1].toLowerCase();
      if (p0 === 'turn' && p1 === 'on') {
        const rest = rawParts.slice(2).filter((w) => !EN_STOPWORDS.has(w.toLowerCase()));
        return { words: rest.length ? ['light', ...mapSingleToken(rest[0])] : ['light', 'lamp'] };
      }
      if (p0 === 'turn' && p1 === 'off') {
        const rest = rawParts.slice(2).filter((w) => !EN_STOPWORDS.has(w.toLowerCase()));
        return { words: rest.length ? ['extinguish', ...mapSingleToken(rest[0])] : ['extinguish', 'lamp'] };
      }
      if (p0 === 'pick' && p1 === 'up') {
        const rest = rawParts.slice(2).filter((w) => !EN_STOPWORDS.has(w.toLowerCase()));
        return { words: rest.length ? ['get', ...mapSingleToken(rest[0])] : ['get'] };
      }
      if (p0 === 'put' && p1 === 'down') {
        const rest = rawParts.slice(2).filter((w) => !EN_STOPWORDS.has(w.toLowerCase()));
        return { words: rest.length ? ['drop', ...mapSingleToken(rest[0])] : ['drop'] };
      }
      if (p0 === 'go' && rawParts.length === 2) {
        return { words: mapSingleToken(rawParts[1]) };
      }
    }

    const mapped = [];
    for (const part of rawParts) {
      if (EN_STOPWORDS.has(part.toLowerCase()) && rawParts.length > 1) continue;
      mapped.push(...mapSingleToken(part));
    }
    return { words: mapped.slice(0, 2) };
  }

  // Unspaced Chinese compound (e.g. "拿钥匙", "打开铁栅栏", "扔斧头", "向北走", "杀巨龙")
  if (/[\u4e00-\u9fff]/.test(stripPolite)) {
    // Pattern: 往/向 + direction + 走?
    const dirMatch = stripPolite.match(/^[往向去到朝](东北|东南|西南|西北|北|南|东|西|上|下|左|右|前|内|外)[边方去来走]?$/);
    if (dirMatch) {
      const d = dirMatch[1];
      if (ZH_PHRASE_MAP.has(d)) return { words: [...ZH_PHRASE_MAP.get(d)] };
    }

    // Pattern: Verb + Noun (e.g. "拿起黄铜提灯", "打开铁栅栏", "拿瓶子")
    for (const [vZh, vEn] of ZH_VERBS) {
      if (stripPolite.startsWith(vZh)) {
        const rawRest = stripPolite.slice(vZh.length).trim();
        if (!rawRest) {
          return { words: [vEn] };
        }
        const strippedRest = rawRest
          .replace(/^(这|那|一)?(个|只|把|件|条|根|颗|块|的)+/, '')
          .trim();
        for (const candidate of [rawRest, strippedRest]) {
          if (!candidate) continue;
          for (const [nZh, nEn] of ZH_NOUNS) {
            if (candidate === nZh || candidate.includes(nZh)) {
              if (vEn === 'walk' || vEn === 'enter') {
                return { words: [nEn] };
              }
              return { words: [vEn, nEn] };
            }
          }
        }
        if (/^[a-z0-9]+$/i.test(rawRest)) {
          return { words: [vEn, rawRest.toLowerCase()] };
        }
      }
    }

    // Pattern: Noun alone (e.g. "提灯", "花瓶")
    for (const [nZh, nEn] of ZH_NOUNS) {
      if (stripPolite === nZh) {
        return { words: [nEn] };
      }
    }
  }

  // Default: single English word
  return { words: [lower] };
}

// ---- Structured Token Renderer (EN / ZH / Bilingual) ----

function renderOneTokenEn(tok) {
  switch (tok.kind) {
    case 'room_long':
      return ADVENT_DATA.rooms[String(tok.roomId)]?.long || '';
    case 'room_short':
      return ADVENT_DATA.rooms[String(tok.roomId)]?.short || '';
    case 'message':
      return ADVENT_DATA.messages[String(tok.id)] || '';
    case 'object_desc':
      return ADVENT_DATA.objects[String(tok.objId)]?.messages?.[String(tok.prop)] || '';
    case 'inventory_item':
      return '  ' + (ADVENT_DATA.objects[String(tok.objId)]?.inventoryMessage || '');
    case 'class_message':
      return ADVENT_DATA.classMessages[tok.rankIndex]?.[1] || '';
    case 'dynamic': {
      const p = tok.params || {};
      switch (tok.key) {
        case 'dwarves_here':
          return `THERE ARE ${p.count} THREATENING LITTLE DWARVES IN THE ROOM WITH YOU.`;
        case 'dwarves_throw':
          return `${p.count} OF THEM THROW KNIVES AT YOU!`;
        case 'dwarves_hit':
          return `${p.count} OF THEM GET YOU!`;
        case 'answer_question':
          return 'PLEASE ANSWER THE QUESTION.';
        case 'you_are_dead':
          return 'YOU HAVE GOTTEN YOURSELF KILLED.';
        case 'what_do_with':
          return `WHAT DO YOU WANT TO DO WITH THE ${String(p.nounText).toUpperCase()}?`;
        case 'see_no':
          return `I SEE NO ${String(p.thingText).toUpperCase()} HERE.`;
        case 'verb_what':
          return `${String(p.verbText).toUpperCase()} WHAT?`;
        case 'okay_say':
          return `OKAY, "${String(p.wordText).toUpperCase()}".`;
        case 'score_if_quit':
          return `IF YOU WERE TO QUIT NOW, YOU WOULD SCORE ${p.score} OUT OF A POSSIBLE ${p.maxScore}.`;
        case 'final_score':
          return `YOU SCORED ${p.score} OUT OF A POSSIBLE ${p.maxScore} USING ${p.turns} TURNS.`;
        case 'next_rating':
          return `TO ACHIEVE THE NEXT HIGHER RATING, YOU NEED ${p.needed} MORE POINT${p.needed > 1 ? 'S' : ''}.`;
        case 'grandmaster_rating':
          return 'TO ACHIEVE THE NEXT HIGHER RATING WOULD BE A NEAT TRICK!\n\nCONGRATULATIONS!!';
        case 'hours_open':
          return 'OPEN ALL DAY.';
        case 'save_hint':
          return 'USE THE SAVE BUTTON OR TYPE "SAVE" TO STORE YOUR PROGRESS LOCALLY.';
        default:
          return '';
      }
    }
    case 'system_note':
      return tok.en || '';
    default:
      return '';
  }
}

function renderOneTokenZh(tok) {
  switch (tok.kind) {
    case 'room_long':
      return ZH_CN.rooms[tok.roomId]?.long || renderOneTokenEn(tok);
    case 'room_short':
      return ZH_CN.rooms[tok.roomId]?.short || renderOneTokenEn(tok);
    case 'message':
      return ZH_CN.messages[tok.id] ?? renderOneTokenEn(tok);
    case 'object_desc':
      return ZH_CN.objects[tok.objId]?.msgs?.[tok.prop] ?? renderOneTokenEn(tok);
    case 'inventory_item':
      return '  • ' + (ZH_CN.objects[tok.objId]?.inv || renderOneTokenEn(tok).trim());
    case 'class_message':
      return ZH_CN.classMessages[tok.rankIndex] || renderOneTokenEn(tok);
    case 'dynamic': {
      const p = { ...(tok.params || {}) };
      if (p.objId && ZH_CN.objects[p.objId]) {
        p.objNameZh = ZH_CN.objects[p.objId].inv;
      }
      if (p.verbId && ZH_CN.verbLabels[p.verbId]) {
        p.verbZh = ZH_CN.verbLabels[p.verbId];
      }
      const fn = ZH_CN.dynamic[tok.key];
      return fn ? fn(p) : renderOneTokenEn(tok);
    }
    case 'system_note':
      return tok.zh || tok.en || '';
    default:
      return '';
  }
}

/**
 * Render an array of structured tokens into plain text for the selected language.
 * lang: 'en' | 'zh' | 'bilingual'
 */
export function renderTokens(tokens, lang = 'zh') {
  const lines = [];
  for (const tok of tokens) {
    const en = renderOneTokenEn(tok);
    const zh = renderOneTokenZh(tok);
    if (!en && !zh) continue;
    if (lang === 'en') {
      lines.push(en);
    } else if (lang === 'zh') {
      lines.push(zh);
    } else {
      // bilingual
      if (en === zh) {
        lines.push(en);
      } else {
        lines.push(`${zh}\n  [${en.replace(/\n/g, '\n   ')}]`);
      }
    }
  }
  return lines.join('\n\n');
}

export function getRoomLabel(roomId, lang = 'zh') {
  const zh = ZH_CN.roomLabels[roomId];
  const r = ADVENT_DATA.rooms[String(roomId)];
  const enShort = r?.short
    ? r.short.replace(/^YOU'RE (IN |AT |ON )?/i, '').replace(/\.$/, '')
    : `ROOM #${roomId}`;
  if (lang === 'en') return enShort;
  if (lang === 'zh') return zh || enShort;
  return zh || `${enShort} (#${roomId})`;
}

export function getObjectLabel(objId, lang = 'zh') {
  const en = ADVENT_DATA.objects[String(objId)]?.inventoryMessage || `OBJ#${objId}`;
  const zh = ZH_CN.objects[objId]?.inv;
  if (lang === 'en') return en.replace(/^\*/, '');
  return zh || en.replace(/^\*/, '');
}
