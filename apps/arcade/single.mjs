#!/usr/bin/env node
// Packs the arcade into one file that can be opened with a double click, without the internet.
//   node apps/arcade/single.mjs <file.html>      from the repository root
import fs from 'node:fs'; import path from 'node:path';
const HERE = import.meta.dirname, read = f => fs.readFileSync(path.join(HERE, f), 'utf8'), out = process.argv[2];
if (!out) { console.error('Which file? node apps/arcade/single.mjs <file.html>'); process.exit(1) }
const code = JSON.parse(read('app.json')).files.map(read).join('\n').replaceAll('</script', '<\\/script');
const sheets = JSON.parse(read('img/sheets.json')), pictures = Object.fromEntries(Object.keys(sheets).map(s => [s + '.png', 'data:image/png;base64,' + fs.readFileSync(path.join(HERE, 'img', s + '.png'), 'base64')]));
fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
fs.writeFileSync(out, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Seattle Arcade</title>
<style>html,body{margin:0;height:100%;background:#07060f;overflow:hidden}.stage{position:fixed;inset:0;display:grid;place-items:center;background:#07060f}canvas{display:block;width:min(100vw,calc(100vh*16/9));aspect-ratio:16/9;outline:none}.load{position:absolute;color:#b9b5d6;font:18px sans-serif}[hidden]{display:none}</style>
</head>
<body>
<div class="stage"><canvas id="c" tabindex="0" aria-label="Arcade game for one to four players"></canvas><div class="load" role="status">Building the maps</div></div>
<script>
self.ARCADE_SHEETS = ${JSON.stringify(sheets)};
self.ARCADE_FILES = ${JSON.stringify(pictures)};
</script>
<script>
${code}
loadPictures().then(() => { run(); document.querySelector('.load').hidden = true }).catch(e => { document.querySelector('.load').textContent = 'The game could not start. ' + e.message });
</script>
</body>
</html>
`);
console.log(out, Math.round(fs.statSync(out).size / 1024) + ' KB');
