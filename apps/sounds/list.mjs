// Writes SOUNDS.md from list.js, and says which files in files/ belong to no sound.
//   node apps/sounds/list.mjs
import fs from 'node:fs';
const D = new URL('./', import.meta.url), { SOUNDS, ALL, matchFile, slug } = new Function(['list.js', 'match.js'].map(f => fs.readFileSync(new URL(f, D), 'utf8')).join('\n') + '\nreturn { SOUNDS, ALL, matchFile, slug }')();
const files = fs.readdirSync(new URL('files/', D)).filter(f => f !== 'README.md').sort(), has = new Map();
for (const f of files) { const s = matchFile(f); if (s) has.set(s.id, (has.get(s.id) || 0) + 1); else console.log(`files/${f} belongs to no sound`) }
const n = k => ALL.filter(s => s.need === k).length, anchor = s => s.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''), o = [];
o.push(`# Sounds the whole game needs

**The game is still silent.** Neither the live game (\`geneva/index.html\`) nor any app, the arcade included, has code that plays a sound yet. This list has ${ALL.length} sounds, and there are files for ${has.size} of them.

**To add a sound**, open the [Sounds app](https://michaelweisbrod12-create.github.io/Games/apps/sounds/) and drop a file onto its line. Or name the file like the sound (column "File name", for example \`jump.mp3\`) and put it into \`apps/sounds/files/\`. More versions of one sound end in a number: \`jump-2.mp3\`.

- **Moment is in**: where the thing that should make the sound already happens. "Not built yet" means the scene itself is still missing.
- **Type**: *Once* plays one time, *Loop* runs as long as something lasts, *Voice* is somebody speaking.
- **Need**: 1 = the game feels wrong without it (${n(1)}), 2 = makes it much better (${n(2)}), 3 = polish (${n(3)}). This order is a suggestion.

This page is written by \`node apps/sounds/list.mjs\` from \`apps/sounds/list.js\`. Change the list there.

| Area | Sounds | Need 1 |
| --- | --- | --- |`);
for (const a of SOUNDS) o.push(`| [${a.area}](#${anchor(a.area)}) | ${a.list.length} | ${a.list.filter(s => s[5] === 1).length} |`);
o.push(`| **Total** | **${ALL.length}** | **${n(1)}** |`);
for (const a of SOUNDS) {
  o.push(`\n## ${a.area}\n`); if (a.note) o.push(a.note + '\n');
  o.push('| Sound | When it plays | Moment is in | Type | Need | File name | In the game |', '| --- | --- | --- | --- | --- | --- | --- |');
  for (const [id, name, when, where, type, need] of a.list) o.push(`| ${name} | ${when} | ${where} | ${type} | ${need} | \`${id}\` | ${has.has(id) ? 'File there, not wired' : 'No'} |`);
}
o.push(`
## What has to be built around the sounds

- **Code that plays the files**, shared by the live game and the arcade: volume by distance, left and right, dull behind walls and under water, and a limit so that 14 shots a second do not pile up.
- **Settings**: volume for everything, effects, music and voices, and a mute button. The Settings menu has nothing for sound yet.
- **Start on the first key or click.** Browsers do not allow sound before that.
- **Several versions** of what is heard often (steps, shots, hits), or it gets tiring quickly.
- **Subtitles stay.** Spoken lines are already shown as text, so voices can come last.
`);
fs.writeFileSync(new URL('../../SOUNDS.md', D), o.join('\n'));
console.log(`${ALL.length} sounds, files for ${has.size}`);
