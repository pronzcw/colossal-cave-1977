// Optional Pure CLI Launcher for Colossal Cave Adventure (1977, 350-point)
// Run: node play-cli.mjs [--en | --zh | --bilingual]

import readline from 'node:readline';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AdventureGame } from './src/engine/game.js';
import { parseUserInput, renderTokens } from './src/engine/parser.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SAVE_PATH = path.join(__dirname, '.cli-save.json');

let lang = 'zh';
if (process.argv.includes('--en')) lang = 'en';
if (process.argv.includes('--bilingual')) lang = 'bilingual';

const game = new AdventureGame();

console.log('============================================================');
console.log('  COLOSSAL CAVE ADVENTURE (1977 · 350-POINT CLASSIC EDITION)');
console.log('  输入 EN / ZH / 双语 随时切换语言 | SAVE / LOAD 存档读档');
console.log('============================================================\n');

const intro = game.start();
console.log(renderTokens(intro, lang) + '\n');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> ',
});

rl.prompt();

rl.on('line', (line) => {
  const parsed = parseUserInput(line);
  if (parsed.meta) {
    if (parsed.meta === 'lang') {
      lang = parsed.arg;
      console.log(`[语言已切换 / Language: ${lang}]\n`);
    } else if (parsed.meta === 'save') {
      fs.writeFileSync(SAVE_PATH, JSON.stringify(game.serialize(), null, 2), 'utf-8');
      console.log(lang === 'en' ? '[Game saved to .cli-save.json]\n' : '[进度已保存至 .cli-save.json]\n');
    } else if (parsed.meta === 'load') {
      if (fs.existsSync(SAVE_PATH)) {
        game.deserialize(JSON.parse(fs.readFileSync(SAVE_PATH, 'utf-8')));
        console.log(lang === 'en' ? '[Game restored.]\n' : '[存档已载入。]\n');
      } else {
        console.log(lang === 'en' ? '[No save file found.]\n' : '[尚未找到存档文件。]\n');
      }
    }
  } else if (parsed.words.length > 0) {
    const tokens = game.doCommand(parsed.words);
    const out = renderTokens(tokens, lang);
    if (out) console.log('\n' + out + '\n');
  }

  if (game.isFinished) {
    rl.close();
  } else {
    rl.prompt();
  }
});
