#!/usr/bin/env bash
# 重新生成字体子集和单文件预览。改过文案后运行一次，否则新字会缺字形。
set -e
cd "$(dirname "$0")/.."
FONT_DIR="${FONT_DIR:-C:/Windows/Fonts}"
node -e "
const fs=require('fs');const t=fs.readFileSync('index.html','utf8')+fs.readFileSync('assets/deck.css','utf8');
let a='';for(let i=32;i<127;i++)a+=String.fromCharCode(i);
fs.writeFileSync('tools/chars.txt',[...new Set(a+t+'，。、；：？！“”（）·×')].filter(c=>c>=' ').join(''))"
uvx -q --from 'fonttools[woff]' pyftsubset "$FONT_DIR/Noto Sans SC (TrueType).otf" --text-file=tools/chars.txt --flavor=woff2 --layout-features='*' --output-file=assets/sans-400.woff2 &
uvx -q --from 'fonttools[woff]' pyftsubset "$FONT_DIR/Noto Sans SC Bold (TrueType).otf" --text-file=tools/chars.txt --flavor=woff2 --layout-features='*' --output-file=assets/sans-700.woff2 &
wait
rm tools/chars.txt
node tools/single-file.mjs
