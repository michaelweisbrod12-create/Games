# The shared base of the mini games

Read this instead of the code. Files: `engine.js` (screen, controls, ground, effects, camera), `kit.js` (copies of the game's helpers, do not edit), `boot.js` (starts an app), `people.js` (the player and heads as pictures, for Cars and Planes), `walker.js` (the player on foot with the real body, for Guns and Animation: call `walkTick(dt)`). Landscape and Continuity do without `engine.js`.

**An app supplies** `tick(dt)`, `paintWorld()`, `paintHud(W, H)` in its `world.js`, and calls `run()` from its page.

**It gets**
- Screen: `g` (canvas context), `VW` 384, `VH` 216, `T` 16 pixels per tile, `camX camY zoom VWz VHz`. 8 pixels = 1 metre.
- Controls: `K.KeyD` and so on while held, `pressed('KeyE')` once per press, `mx my mdown rdown`.
- Ground: set `ground = x => height`; ask `gAt(x)`, `roadTop(x)`; draw with `paintGround(true)` (true = with road).
- Camera: `look(x, y, ahead, dt)` every tick, `zoomTo`.
- Effects: `spark(x,y,vx,vy,life)`, `sparks(x,y)`, `puff(x,y,count,colour,speed)`, lists `P` particles, `LGT` flashes, `TX` rising numbers. Message: `msg = '...'; msgT = seconds`.
- Drawing: `R(g,x,y,w,h,colour)`, `txt(text,x,y,colour,align)`, `ptxt(g,text,x,y,colour)` tiny letters, `panel(x,y,w,h)`, `glow(x,y,radius,colour,strength)`, `clamp`, `hsh` (fixed random number).
- Shared data: `POOL.<app>.<name>`, for what `app.json` lists under `uses`. Pictures arrive loaded, as `.image`.

**app.json**: `files` = scripts in loading order, `extra` = files of this app that the mini game does not run, `borrowed` = copies of other apps' code, `parts` = stretches of a long function (see `../README.md`), `uses` = shared data it needs from other apps.
