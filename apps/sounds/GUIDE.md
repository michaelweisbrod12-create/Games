# Sounds

The list of all sounds, and a page to drop files onto them. Nothing here plays in the game yet.

| What | Open |
| --- | --- |
| The list: file name, sound, when, where, type, need | `list.js` |
| Which sound a file belongs to, by its name | `match.js` |
| The page | `index.html` |
| The sound files | `files/` |
| Writes `SOUNDS.md` again and names files that fit nothing | `list.mjs` |

**How a file finds its sound**: by its name without the ending. `Jump.mp3`, `jump-2.wav` and `JUMP 3.ogg` are three versions of `jump`. On the page a file dropped onto a line belongs to that line whatever it is called, and gets the right name.

**On the page** dropped files are kept in that browser only (IndexedDB `seattle_sounds`). "Save for the game" packs them into a zip with the right names. Its files go into `files/`. The page asks GitHub what is in `files/`, so files uploaded there show up without any change here.

**Rules**
- Never change a file name in `list.js` once there is a file for it.
- After a change of the list or the files: `node apps/sounds/list.mjs`.
- Playing the sounds in the live game goes through the apps that own each moment, and into the demo only when Michael says so.
