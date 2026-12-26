# Sounds the whole game needs

**The game is still silent.** Neither the live game (`geneva/index.html`) nor any app, the arcade included, has code that plays a sound yet. This list has 336 sounds, and there are files for 0 of them.

**To add a sound**, open the [Sounds app](https://michaelweisbrod12-create.github.io/Games/apps/sounds/) and drop a file onto its line. Or name the file like the sound (column "File name", for example `jump.mp3`) and put it into `apps/sounds/files/`. More versions of one sound end in a number: `jump-2.mp3`.

- **Moment is in**: where the thing that should make the sound already happens. "Not built yet" means the scene itself is still missing.
- **Type**: *Once* plays one time, *Loop* runs as long as something lasts, *Voice* is somebody speaking.
- **Need**: 1 = the game feels wrong without it (140), 2 = makes it much better (141), 3 = polish (55). This order is a suggestion.

This page is written by `node apps/sounds/list.mjs` from `apps/sounds/list.js`. Change the list there.

| Area | Sounds | Need 1 |
| --- | --- | --- |
| [Movement and the body](#movement-and-the-body) | 24 | 10 |
| [Guns](#guns) | 37 | 16 |
| [Hits, blades and explosions](#hits-blades-and-explosions) | 22 | 12 |
| [Police and the wanted level](#police-and-the-wanted-level) | 19 | 9 |
| [People and other characters](#people-and-other-characters) | 13 | 4 |
| [Cars and the road](#cars-and-the-road) | 35 | 11 |
| [Planes, airship and the war in the air](#planes-airship-and-the-war-in-the-air) | 33 | 17 |
| [Opening scene](#opening-scene) | 22 | 11 |
| [The world around you](#the-world-around-you) | 27 | 7 |
| [Animals, hunting and fishing](#animals-hunting-and-fishing) | 15 | 7 |
| [Items, home and shops](#items-home-and-shops) | 19 | 5 |
| [Menus and messages](#menus-and-messages) | 13 | 4 |
| [Arcade](#arcade) | 26 | 12 |
| [Arcade: Sneak](#arcade-sneak) | 16 | 9 |
| [Music](#music) | 15 | 6 |
| **Total** | **336** | **140** |

## Movement and the body

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Footsteps, street | Walking and running on pavement or asphalt. Slow, fast and crouched versions, about 4 variations | Live game | Once | 1 | `footsteps-street` | No |
| Footsteps, indoors | Walking on wood, tiles and carpet in shops, the flat and clubs | Live game | Once | 2 | `footsteps-indoors` | No |
| Footsteps, metal | The airship, its gun deck and hull, the Needle | Live game | Once | 2 | `footsteps-metal` | No |
| Footsteps, forest and dirt | The mountain road, the hunting camp, the redwood forest, the fishing village | Live game | Once | 2 | `footsteps-forest-and-dirt` | No |
| Footsteps, creek | Wading through a creek in the forest | Live game | Once | 3 | `footsteps-creek` | No |
| Limping step | Walking with a hurt leg: one heavy, one dragged step | Live game | Once | 2 | `limping-step` | No |
| Jump | Leaving the ground, with a short breath | Live game | Once | 1 | `jump` | No |
| Landing | Touching the ground after a normal jump | Live game | Once | 1 | `landing` | No |
| Hard landing | A fall of more than one storey: thud, crack and a cry | Live game | Once | 1 | `hard-landing` | No |
| Slide | Ctrl while running, with the sparks | Live game | Loop | 1 | `slide` | No |
| Crouch | Going down and getting up: a rustle of clothes | Live game | Once | 3 | `crouch` | No |
| Ladder | Each rung while climbing | Live game | Once | 2 | `ladder` | No |
| Stairs | Walking up or down the steps of the old town | Live game | Once | 3 | `stairs` | No |
| Jetpack start and stop | Space in the air | Live game | Once | 1 | `jetpack-start-and-stop` | No |
| Jetpack flame | While it flies, stronger with W, softer while hovering | Live game | Loop | 1 | `jetpack-flame` | No |
| Jetpack empty | Fuel runs out: sputter and cough | Live game | Once | 2 | `jetpack-empty` | No |
| Splash in | Falling or jumping into water, small and big | Live game | Once | 1 | `splash-in` | No |
| Swim stroke | Every stroke, at the surface and below | Live game | Once | 2 | `swim-stroke` | No |
| Under water | Everything sounds dull, with bubbles, while the head is under | Live game | Loop | 2 | `under-water` | No |
| Out of the water | Jumping out, dripping | Live game | Once | 3 | `out-of-the-water` | No |
| Hurt, player | Every hit you take: a few short grunts | Live game | Once | 1 | `hurt-player` | No |
| Heartbeat | While health is low | Live game | Loop | 2 | `heartbeat` | No |
| Death, player | Going down | Live game | Once | 1 | `death-player` | No |
| Knocked out | Blow to the head, then a ringing that fades into the black screen | Live game | Once | 2 | `knocked-out` | No |

## Guns

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Pulse Pistol shot | Each shot | Live game, arcade | Once | 1 | `pulse-pistol-shot` | No |
| Magnum Revolver shot | Each shot, heavy | Live game, arcade | Once | 1 | `magnum-revolver-shot` | No |
| Scattergun shot | Each shot, then the pump | Live game, arcade | Once | 1 | `scattergun-shot` | No |
| Arc Rifle shot | Very fast electric crackle, has to work at 14 shots a second | Live game, arcade | Loop | 1 | `arc-rifle-shot` | No |
| Cascade Rifle shot | Each shot: loud crack and long echo, then the bolt | Live game, arcade | Once | 1 | `cascade-rifle-shot` | No |
| Hunting Rifle shot | Each shot, rolling through the valley, then the bolt | Live game, arcade | Once | 1 | `hunting-rifle-shot` | No |
| Empire Rifle shot | Guards and soldiers of the Empire, you on the airship, the arcade | Live game, arcade | Once | 1 | `empire-rifle-shot` | No |
| Empire Sidearm shot | Quiet, short | Arcade | Once | 2 | `empire-sidearm-shot` | No |
| Viper SMG shot | Rapid fire | Arcade | Once | 1 | `viper-smg-shot` | No |
| Trident Carbine burst | Three shots in one pull | Arcade | Once | 1 | `trident-carbine-burst` | No |
| Hornet burst | Five shots in one pull | Arcade | Once | 2 | `hornet-burst` | No |
| Hailstorm spin and fire | Barrels spin up, fire very fast, spin down | Arcade | Loop | 1 | `hailstorm-spin-and-fire` | No |
| Longsight Rifle shot | Each shot, clean and dry | Arcade | Once | 2 | `longsight-rifle-shot` | No |
| Ranger Rifle shot | The starting gun of Rounds | Arcade | Once | 1 | `ranger-rifle-shot` | No |
| Thumper shot | Hollow thump of the grenade | Arcade | Once | 1 | `thumper-shot` | No |
| Rocket Launcher shot | Launch, then the rocket hissing until it hits | Arcade | Once | 1 | `rocket-launcher-shot` | No |
| Silenced shot | Any gun with the Silencer | Live game | Once | 2 | `silenced-shot` | No |
| Shot far away | Shots off the screen, dull, with echo | Live game | Once | 2 | `shot-far-away` | No |
| Reload, magazine | Magazine out, magazine in, slide. Pistols, rifles, SMG | Live game, arcade | Once | 1 | `reload-magazine` | No |
| Reload, revolver | Shells out, rounds in, drum closes | Live game, arcade | Once | 2 | `reload-revolver` | No |
| Reload, shells one by one | Scattergun | Live game, arcade | Once | 2 | `reload-shells-one-by-one` | No |
| Reload, arc cell | Old cell hisses out, new one charges up | Live game, arcade | Once | 2 | `reload-arc-cell` | No |
| Reload, bolt rifles | Cascade and Hunting Rifle, 3 to 3.5 seconds | Live game, arcade | Once | 2 | `reload-bolt-rifles` | No |
| Reload, rocket and grenades | Rocket Launcher and Thumper | Arcade | Once | 2 | `reload-rocket-and-grenades` | No |
| Empty click | Trigger without ammo | Live game, arcade | Once | 1 | `empty-click` | No |
| Shell drops | Brass on the ground after a shot. Three kinds: pistol, shotgun, rifle | Live game | Once | 3 | `shell-drops` | No |
| Gun jams | The gun locks up | Live game | Once | 1 | `gun-jams` | No |
| Jam, right key | Each correct key while clearing it | Live game | Once | 2 | `jam-right-key` | No |
| Jam, wrong key | Wrong key or too slow | Live game | Once | 2 | `jam-wrong-key` | No |
| Jam cleared | The stuck round flies out, the gun is ready | Live game | Once | 2 | `jam-cleared` | No |
| Draw and switch gun | Changing the slot | Live game | Once | 2 | `draw-and-switch-gun` | No |
| Aim down the sights | Right mouse button or LT | Live game, arcade | Once | 3 | `aim-down-the-sights` | No |
| Scope in and out | Looking through the rifle scope | Live game | Once | 2 | `scope-in-and-out` | No |
| Laser on | The laser sight switches on | Live game | Once | 3 | `laser-on` | No |
| Attachment clicks in | Fitting a scope, silencer, drum or laser at the workbench | Live game | Once | 2 | `attachment-clicks-in` | No |
| Take a gun, by tier | Picking a gun up: Common is plain, Legendary shines | Live game | Once | 2 | `take-a-gun-by-tier` | No |
| Legendary glow | Soft hum near a Legendary gun on the ground | Live game | Loop | 3 | `legendary-glow` | No |

## Hits, blades and explosions

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Bullet hits a body | Every hit | Live game, arcade | Once | 1 | `bullet-hits-a-body` | No |
| Bullet hits armor | Metal clank instead of flesh | Live game, arcade | Once | 1 | `bullet-hits-armor` | No |
| Headshot | Special, satisfying sound | Live game, arcade | Once | 1 | `headshot` | No |
| Helmet holds | HELMET HELD | Live game | Once | 2 | `helmet-holds` | No |
| Hat or helmet flies off | And lands on the ground | Live game | Once | 3 | `hat-or-helmet-flies-off` | No |
| Ricochet | A shot bounces off stone or metal | Live game, arcade | Once | 1 | `ricochet` | No |
| Bullet hits wood, glass, stone or metal | One short sound for each material | Live game, arcade | Once | 2 | `bullet-hits-wood-glass-stone-or-metal` | No |
| Bullet hits water | Small splash, and the slow bullet under water | Live game | Once | 3 | `bullet-hits-water` | No |
| Bullet flies past | Near miss | Live game, arcade | Once | 2 | `bullet-flies-past` | No |
| Punch swing | Jab, cross, body blow, uppercut | Live game, arcade | Once | 1 | `punch-swing` | No |
| Punch lands | Light and heavy | Live game, arcade | Once | 1 | `punch-lands` | No |
| Kick and stomp | Swing and hit | Live game | Once | 2 | `kick-and-stomp` | No |
| Knife swing | High, middle and low cut | Live game, arcade | Once | 1 | `knife-swing` | No |
| Knife hits | Cut and stab | Live game, arcade | Once | 1 | `knife-hits` | No |
| Blade on blade | A stab is blocked, in the arcade's knife duel | Arcade | Once | 1 | `blade-on-blade` | No |
| Wrestling for the gun | Somebody grabs your gun: struggle, cloth, breath | Live game | Once | 2 | `wrestling-for-the-gun` | No |
| Body falls | Somebody goes down | Live game, arcade | Once | 1 | `body-falls` | No |
| Small explosion | Grenade, car parts, a hit on the airship | Live game, arcade | Once | 1 | `small-explosion` | No |
| Big explosion | Planes, rockets, bombs | Live game, arcade | Once | 1 | `big-explosion` | No |
| Explosion far away | The battle in the sky, flak over the city | Live game | Once | 2 | `explosion-far-away` | No |
| Debris | Pieces that rain down after an explosion | Live game, arcade | Once | 2 | `debris` | No |
| Fire burning | Wrecks and burning planes | Live game | Loop | 2 | `fire-burning` | No |

## Police and the wanted level

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| "Halt!" | An officer sees your gun or stops you (HALT! on the screen) | Live game | Voice | 1 | `halt` | No |
| "Found you!" | You are found in your hiding place | Live game | Voice | 2 | `found-you` | No |
| "A body!" | An officer finds somebody dead | Live game | Voice | 2 | `a-body` | No |
| Officer hurt and down | Grunts through the helmet | Live game | Once | 1 | `officer-hurt-and-down` | No |
| Police radio | Short bursts of static and code near officers | Live game | Once | 2 | `police-radio` | No |
| Siren, chase | Police cars that are after you | Live game | Loop | 1 | `siren-chase` | No |
| Siren, pull over | A short whoop while a car signals you to stop | Live game | Once | 1 | `siren-pull-over` | No |
| Loudspeaker, police car | "Pull over and stop" | Live game | Voice | 2 | `loudspeaker-police-car` | No |
| Heat goes up | The wanted level rises | Live game | Once | 1 | `heat-goes-up` | No |
| Heat is off | You got away | Live game | Once | 1 | `heat-is-off` | No |
| Searching | Quiet tension while they look for you | Live game | Loop | 2 | `searching` | No |
| Arrested | Handcuffs, then the fine | Live game | Once | 1 | `arrested` | No |
| Breaking free | You tear yourself out of an officer's grip | Live game | Once | 2 | `breaking-free` | No |
| Special unit arrives | Heavy boots and gear at a high wanted level | Live game | Once | 3 | `special-unit-arrives` | No |
| Gunship engines | The police gunship above you | Live game | Loop | 1 | `gunship-engines` | No |
| Gunship gun | Its heavy bursts | Live game | Once | 1 | `gunship-gun` | No |
| Gunship searchlight | Clicks on and finds you | Live game | Once | 3 | `gunship-searchlight` | No |
| Gunship goes down | Engines fail, then the crash | Live game | Once | 2 | `gunship-goes-down` | No |
| Police plane | Flying past, firing | Live game | Loop | 2 | `police-plane` | No |

## People and other characters

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Crowd murmur | Streets, by day. Thinner at night | Live game | Loop | 2 | `crowd-murmur` | No |
| Scream and panic | People run from a gun, a fight or a crash | Live game | Once | 1 | `scream-and-panic` | No |
| Hurt, passers-by | Several voices | Live game | Once | 1 | `hurt-passers-by` | No |
| Death, passers-by | Several voices | Live game | Once | 1 | `death-passers-by` | No |
| Angry shout | Somebody you hit fights back | Live game | Voice | 2 | `angry-shout` | No |
| "Thief!" | You steal from a shop | Live game | Voice | 1 | `thief` | No |
| "Get out, thief!" | You come back to a shop you stole from | Live game | Voice | 2 | `get-out-thief` | No |
| Shopkeeper greeting | A counter opens, friendly mumble | Live game | Voice | 3 | `shopkeeper-greeting` | No |
| Hunters talk | The ten lines at the hunting camp, or a gruff mumble | Live game | Voice | 3 | `hunters-talk` | No |
| Hunters turn on you | Shout, then rifles are loaded | Live game | Once | 3 | `hunters-turn-on-you` | No |
| Needle security and lookouts | Alarm shout when they turn on you | Live game | Voice | 2 | `needle-security-and-lookouts` | No |
| Village watch | Alarm shout, wooden rattle or bell | Live game | Once | 2 | `village-watch` | No |
| Tow truck driver | "Fine. Park it properly next time." | Live game | Voice | 3 | `tow-truck-driver` | No |

## Cars and the road

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Engine, small car | Cricket 4 and the traffic. Follows the revs, all gears | Live game | Loop | 1 | `engine-small-car` | No |
| Engine, sedan and van | Rainier Sedan, Mule Cargo | Live game | Loop | 2 | `engine-sedan-and-van` | No |
| Engine, V8 | Sasquatch V8 | Live game | Loop | 2 | `engine-v8` | No |
| Engine, sports car | Chinook S, high revs | Live game | Loop | 2 | `engine-sports-car` | No |
| Engine, V12 | Aurora GT | Live game | Loop | 2 | `engine-v12` | No |
| Engine, hypercar | Absolute Zero | Live game | Loop | 2 | `engine-hypercar` | No |
| Engine, truck | Colossus 6x4, deep diesel, air brakes | Live game | Loop | 2 | `engine-truck` | No |
| Engine starts and stops | Getting in and out | Live game | Once | 1 | `engine-starts-and-stops` | No |
| Gear shift | Each change, quicker with a better gearbox | Live game | Once | 1 | `gear-shift` | No |
| Turbo | Whistle while it builds, hiss and pop on the shift | Live game | Once | 2 | `turbo` | No |
| Rev limiter | Engine at the red line | Live game | Once | 3 | `rev-limiter` | No |
| Out of gas | Engine coughs and dies | Live game | Once | 2 | `out-of-gas` | No |
| Brakes | Normal braking | Live game | Once | 2 | `brakes` | No |
| Tires squeal | Full braking, handbrake, U-turn | Live game | Loop | 1 | `tires-squeal` | No |
| Tires roll and wind | Gets louder with speed | Live game | Loop | 2 | `tires-roll-and-wind` | No |
| Reverse | Whine, and beeping for the truck | Live game | Loop | 3 | `reverse` | No |
| Car door | Open and close | Live game | Once | 1 | `car-door` | No |
| Van doors | The rear doors of the Mule Cargo | Live game | Once | 3 | `van-doors` | No |
| Crash, light | Scrape and bump | Live game | Once | 1 | `crash-light` | No |
| Crash, heavy | Metal and glass | Live game | Once | 1 | `crash-heavy` | No |
| Windshield | You fly out through the glass | Live game | Once | 1 | `windshield` | No |
| Car is hit by a bullet | Metal, and breaking windows | Live game | Once | 1 | `car-is-hit-by-a-bullet` | No |
| Car is wrecked | The engine dies, smoke hisses | Live game | Once | 2 | `car-is-wrecked` | No |
| Somebody is run over | Dull hit | Live game | Once | 1 | `somebody-is-run-over` | No |
| Horn | Traffic that is stuck behind you (HONK! on the screen). Three different horns | Live game | Once | 1 | `horn` | No |
| Car passes | Traffic close by, and faster on Highway 101 | Live game | Once | 2 | `car-passes` | No |
| Highway merge | Pulling out into the fast traffic | Live game | Once | 3 | `highway-merge` | No |
| Tunnel echo | Driving through the highway tunnel | Live game | Once | 3 | `tunnel-echo` | No |
| Garage door | Opens and closes | Live game | Once | 2 | `garage-door` | No |
| Gas pump | Nozzle in, fuel running, click when full | Live game | Loop | 2 | `gas-pump` | No |
| Gas can | 10 liters gurgling into the tank | Live game | Once | 3 | `gas-can` | No |
| Tow truck | Beeping, winch and chain while it loads your car | Live game | Loop | 2 | `tow-truck` | No |
| Torn off the hook | You drive off while the truck holds your car | Live game | Once | 3 | `torn-off-the-hook` | No |
| Traffic light | Ticking at the two crossings | Live game | Once | 3 | `traffic-light` | No |
| Bus | Arrives, doors hiss, drives off | Live game | Once | 3 | `bus` | No |

## Planes, airship and the war in the air

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Propeller engine, light | Sparrow Trainer, Dragonfly Racer, Swallow Tri-Wing. Follows the gas | Live game | Loop | 1 | `propeller-engine-light` | No |
| Propeller engine, heavy | Heron Flying Boat, Bumblebee Heavy Bomber | Live game | Loop | 2 | `propeller-engine-heavy` | No |
| Rocket engine | Nightbat | Live game | Loop | 2 | `rocket-engine` | No |
| Hover engine | Hornet Hoverjet, louder close to the ground | Live game | Loop | 1 | `hover-engine` | No |
| Plane engine starts and stops | Climbing in and out | Live game | Once | 2 | `plane-engine-starts-and-stops` | No |
| Boost | Shift in a plane | Live game | Once | 2 | `boost` | No |
| Wind in flight | Grows with speed, howls in a dive | Live game | Loop | 2 | `wind-in-flight` | No |
| Stall warning | The wings let go | Live game | Loop | 1 | `stall-warning` | No |
| Landing gear | Up and down with G | Live game | Once | 2 | `landing-gear` | No |
| Touchdown | Wheels on the runway, soft or hard | Live game | Once | 1 | `touchdown` | No |
| Belly landing | Metal grinding along the ground | Live game | Loop | 2 | `belly-landing` | No |
| Water landing | Smooth glide or hard slap | Live game | Once | 2 | `water-landing` | No |
| Plane guns | The guns of your plane, single and twin | Live game | Once | 1 | `plane-guns` | No |
| Plane is hit | Bullet through the hull | Live game | Once | 1 | `plane-is-hit` | No |
| Plane explodes | Shot down or crashed | Live game | Once | 1 | `plane-explodes` | No |
| Plane sinks | Water rushes in, bubbles | Live game | Once | 2 | `plane-sinks` | No |
| Low fuel | Warning beep, cars too | Live game | Once | 2 | `low-fuel` | No |
| Engine dies | Out of fuel, only wind remains | Live game | Once | 2 | `engine-dies` | No |
| Restricted airspace | Alarm with the countdown over the city | Live game | Loop | 1 | `restricted-airspace` | No |
| Missile launch and flight | Air defense fires at you | Live game | Once | 1 | `missile-launch-and-flight` | No |
| Missile lock | Faster and faster beeping while one is coming | Live game | Loop | 2 | `missile-lock` | No |
| Flak gun | The two big guns, one shell every 4 seconds | Live game | Once | 1 | `flak-gun` | No |
| Flak bursts | Shells explode near you | Live game | Once | 1 | `flak-bursts` | No |
| Through the clouds | A soft whoosh | Live game | Once | 3 | `through-the-clouds` | No |
| Rebel fighter | Engine and guns, passing close | Live game | Loop | 1 | `rebel-fighter` | No |
| Fighter goes down | Falling howl, then the crash | Live game | Once | 1 | `fighter-goes-down` | No |
| Rebel transport | Heavy engines hovering over the deck | Live game | Loop | 2 | `rebel-transport` | No |
| Boarders on ropes | Zip down the rope, boots on metal | Live game | Once | 2 | `boarders-on-ropes` | No |
| Airship engines | Deep hum outside, softer inside | Live game | Loop | 1 | `airship-engines` | No |
| Airship is hit | Boom, creaking steel, the deck sways | Live game | Once | 1 | `airship-is-hit` | No |
| Airship gun | The big deck guns you take over with E | Live game | Once | 1 | `airship-gun` | No |
| Airship gun overheats | Hiss and locked trigger | Live game | Once | 2 | `airship-gun-overheats` | No |
| Airship alarm | During the attack | Live game | Loop | 1 | `airship-alarm` | No |

## Opening scene

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Wind above the clouds | The calm start with the falcon | Live game | Loop | 1 | `wind-above-the-clouds` | No |
| Falcon call | Once or twice while it glides | Live game | Once | 1 | `falcon-call` | No |
| Falcon wings | Flap, glide, dive | Live game | Once | 2 | `falcon-wings` | No |
| Dive through the cloud | Wind rises into the white, then the battle breaks in | Live game | Once | 1 | `dive-through-the-cloud` | No |
| Stray bullet | Whistle, hit, feathers | Live game | Once | 1 | `stray-bullet` | No |
| Airship breaks through the cloud | Huge, deep, slow | Live game | Once | 1 | `airship-breaks-through-the-cloud` | No |
| SEATTLE appears | The title, with the letters | Live game | Once | 1 | `seattle-appears` | No |
| Flight through the letter A | Whoosh into the ship, then black | Live game | Once | 1 | `flight-through-the-letter-a` | No |
| Officer's calls | "Rebel fighters! All hands to the outer guns!", "You, up to the top deck!" | Live game | Voice | 2 | `officer-s-calls` | No |
| Soldier's call | "Boarders on the top deck! Hold them off!" | Live game | Voice | 2 | `soldier-s-call` | No |
| Pilot smashes onto the hull | Thrown out of the plane, hits the deck, gets up | Live game | Once | 2 | `pilot-smashes-onto-the-hull` | No |
| Hatch opens | The hatch on the top deck | Live game | Once | 2 | `hatch-opens` | No |
| Captain and guard talk | The three lines in the cabin, heard dully through the door | Live game | Voice | 1 | `captain-and-guard-talk` | No |
| Hand over your mouth | Grab, muffled struggle, the blow | Live game | Once | 1 | `hand-over-your-mouth` | No |
| Friend in the cell | Whisper of cloth, straps, two clicks of the detonators | Live game | Once | 2 | `friend-in-the-cell` | No |
| "You are a rebel spy." | The captain on the top deck | Live game | Voice | 1 | `you-are-a-rebel-spy` | No |
| The kick | Boot, breath, over the edge | Live game | Once | 1 | `the-kick` | No |
| The fall | Wind rushing for 4 seconds | Not built yet | Loop | 2 | `the-fall` | No |
| Charges free your arms | Two small bangs | Not built yet | Once | 2 | `charges-free-your-arms` | No |
| Glider opens and breaks | Cloth snaps open, then tears | Not built yet | Once | 2 | `glider-opens-and-breaks` | No |
| Hitting the water | Hard splash, then 8 seconds of silence | Not built yet | Once | 2 | `hitting-the-water` | No |
| Waking up | Blurry sounds, waves, the fisherman's question | Not built yet | Voice | 3 | `waking-up` | No |

## The world around you

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| City, day | Traffic hum, far voices | Live game | Loop | 1 | `city-day` | No |
| City, night | Darker, emptier, neon buzzing | Live game | Loop | 1 | `city-night` | No |
| Neon sign | Buzz and flicker close to a sign | Live game | Loop | 3 | `neon-sign` | No |
| Rain | During a storm, dull when you are inside | Live game | Loop | 1 | `rain` | No |
| Thunder | A moment after each lightning | Live game | Once | 1 | `thunder` | No |
| Wind | Storms, roofs, high places | Live game | Loop | 2 | `wind` | No |
| Burning barrel | Close to one in the alleys | Live game | Loop | 3 | `burning-barrel` | No |
| Bay and harbor | Waves on the wall, creaking ships, a ship's horn far away | Live game | Loop | 2 | `bay-and-harbor` | No |
| Harbor cranes | Slow machines in the port | Live game | Loop | 3 | `harbor-cranes` | No |
| Fishing village | Small waves, nets, wind chimes, gulls | Live game | Loop | 2 | `fishing-village` | No |
| Slum and alleys | Dripping water, vents, far arguments | Live game | Loop | 3 | `slum-and-alleys` | No |
| Rich streets | Quiet, fountains, soft hum | Live game | Loop | 3 | `rich-streets` | No |
| King Street Station | Large hall with echo, announcements | Live game | Loop | 3 | `king-street-station` | No |
| Airport | Turbines, announcements, wind on the field | Live game | Loop | 2 | `airport` | No |
| Highway | Steady rush of traffic | Live game | Loop | 2 | `highway` | No |
| Mountain road | Wind, waterfalls | Live game | Loop | 2 | `mountain-road` | No |
| Redwood forest | Birds and creeks by day, crickets and owls at night | Live game | Loop | 1 | `redwood-forest` | No |
| The forest goes quiet | All forest sounds fade before something attacks | Live game | Once | 1 | `the-forest-goes-quiet` | No |
| Hunting camp | Campfire, coffee pot, low talk | Live game | Loop | 3 | `hunting-camp` | No |
| The lab on Mount Olympus | Cold hum of the Empire | Live game | Loop | 3 | `the-lab-on-mount-olympus` | No |
| Space Needle | Lift going up and down, lobby hum | Live game | Loop | 3 | `space-needle` | No |
| Club | Heavy beat, muffled from the street | Live game | Loop | 2 | `club` | No |
| Casino | Machines, chips, murmur | Live game | Loop | 2 | `casino` | No |
| Restaurant | Plates, glasses, talk | Live game | Loop | 3 | `restaurant` | No |
| Hospital | Calm beeping | Live game | Loop | 3 | `hospital` | No |
| Workshop and body shop | Tools, sparks, compressor | Live game | Loop | 3 | `workshop-and-body-shop` | No |
| Doors | Shop, flat and glass doors opening and closing | Live game | Once | 1 | `doors` | No |

## Animals, hunting and fishing

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Bush rustles | Something hides in it, or you brush past | Live game | Once | 1 | `bush-rustles` | No |
| Deer and stag | Hooves when they flee, the stag's roar | Live game | Once | 2 | `deer-and-stag` | No |
| Hare and fox | Light quick steps, the fox's bark | Live game | Once | 3 | `hare-and-fox` | No |
| Boar | Grunts, then the charge | Live game | Once | 1 | `boar` | No |
| Wolf | Growl and howl, then the charge | Live game | Once | 1 | `wolf` | No |
| Bear | Roar, heavy steps | Live game | Once | 1 | `bear` | No |
| The Hollow | Something you should not hear in a forest: its own eerie sound | Live game | Once | 1 | `the-hollow` | No |
| Animal hit and down | Per size: small, medium, large | Live game | Once | 2 | `animal-hit-and-down` | No |
| Animal bites or rams you | The hit itself | Live game | Once | 1 | `animal-bites-or-rams-you` | No |
| Swans and fish | Wings on the water, a fish jumping | Live game | Once | 3 | `swans-and-fish` | No |
| Cast the line | Rod swings, line runs, bait drops in | Live game | Once | 2 | `cast-the-line` | No |
| Fish nibbles | Tiny tugs. Too early and it is gone | Live game | Once | 2 | `fish-nibbles` | No |
| Fish bites | Clear signal to click | Live game | Once | 1 | `fish-bites` | No |
| Reeling in | While the bar is on the screen, faster when it goes well | Live game | Loop | 2 | `reeling-in` | No |
| Fish caught or lost | Splash and success, or the line goes slack | Live game | Once | 2 | `fish-caught-or-lost` | No |

## Items, home and shops

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Pick up | Any item from the ground | Live game | Once | 1 | `pick-up` | No |
| Drop and trash can | Q, and throwing something in the trash | Live game | Once | 2 | `drop-and-trash-can` | No |
| Eat | Bread, cheese, apple, chocolate: a bite | Live game | Once | 2 | `eat` | No |
| Drink | Coffee, hot chocolate, energy drink, tonic | Live game | Once | 2 | `drink` | No |
| Bandage | Wrapping cloth | Live game | Once | 2 | `bandage` | No |
| Healed | Health goes up | Live game | Once | 1 | `healed` | No |
| Repair kit | Ratchet and welding on the car or plane | Live game | Once | 2 | `repair-kit` | No |
| Put on armor | Scrap, Bronze, Steel, Carbon and Titan: from rattling to humming | Live game | Once | 2 | `put-on-armor` | No |
| Armor breaks | The last of it is shot away | Arcade | Once | 2 | `armor-breaks` | No |
| Chest and gun rack | Open, close, hang a gun up | Live game | Once | 2 | `chest-and-gun-rack` | No |
| Cooking | Sizzling, then ready | Live game | Once | 3 | `cooking` | No |
| Sleep | Lying down, soft fade to the morning | Live game | Once | 2 | `sleep` | No |
| Mirror and wardrobe | Cloth, hangers | Live game | Once | 3 | `mirror-and-wardrobe` | No |
| Buy | Gold leaves | Live game | Once | 1 | `buy` | No |
| Sell and gold gained | Coins | Live game | Once | 1 | `sell-and-gold-gained` | No |
| Not enough gold | Short refusal | Live game | Once | 1 | `not-enough-gold` | No |
| Buy a car or a plane | A bigger moment than an apple | Live game | Once | 2 | `buy-a-car-or-a-plane` | No |
| Workshop fits a part | Impact wrench | Live game | Once | 3 | `workshop-fits-a-part` | No |
| Hospital: patched up | You wake up and pay | Live game | Once | 2 | `hospital-patched-up` | No |

## Menus and messages

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Move in a menu | Next button, slot or tile, mouse and controller | Live game, arcade | Once | 1 | `move-in-a-menu` | No |
| Confirm | Click or A | Live game, arcade | Once | 1 | `confirm` | No |
| Back and close | Esc or B | Live game, arcade | Once | 1 | `back-and-close` | No |
| Not possible | A button that does nothing right now | Live game, arcade | Once | 1 | `not-possible` | No |
| Pause and resume | The world goes dull behind the menu | Live game, arcade | Once | 2 | `pause-and-resume` | No |
| Slider and switch | Settings | Live game, arcade | Once | 3 | `slider-and-switch` | No |
| Message appears | Text at the bottom of the screen | Live game | Once | 3 | `message-appears` | No |
| Good news | Insurance pays, plane is ready, car is back | Live game | Once | 3 | `good-news` | No |
| Warning | Low fuel, turning circle ahead, storm coming | Live game | Once | 2 | `warning` | No |
| New place | The name of the district appears | Live game | Once | 3 | `new-place` | No |
| Loading screen | Between the big sections | Live game | Loop | 3 | `loading-screen` | No |
| Upgrade bar fills | Enough beaten enemies for a new upgrade | Upgrades app | Once | 3 | `upgrade-bar-fills` | No |
| Choose an upgrade | Five cards turn over, one is taken | Upgrades app, arcade | Once | 2 | `choose-an-upgrade` | No |

## Arcade

Guns, hits, explosions, steps, jumps and menus are shared with the live game and stand in the lists above.

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Player joins | A on the controller. Four slightly different notes, one per player | Arcade | Once | 1 | `player-joins` | No |
| Player is ready | Look chosen | Arcade | Once | 2 | `player-is-ready` | No |
| Player leaves or controller lost | Disconnected, game paused | Arcade | Once | 2 | `player-leaves-or-controller-lost` | No |
| Map and mode chosen | Heavy confirm | Arcade | Once | 2 | `map-and-mode-chosen` | No |
| Countdown | 3, 2, 1 before a match | Arcade | Once | 1 | `countdown` | No |
| Fight! | The start | Arcade | Once | 1 | `fight` | No |
| Obstacle cracks | First and second stage of damage | Arcade | Once | 2 | `obstacle-cracks` | No |
| Wood breaks | Crates, barrels, palisades, trunks | Arcade | Once | 1 | `wood-breaks` | No |
| Glass breaks | Windows and panels | Arcade | Once | 1 | `glass-breaks` | No |
| Metal breaks | Mailbox, gears, booth, coal cart | Arcade | Once | 2 | `metal-breaks` | No |
| Ice and rock break | Mountain map | Arcade | Once | 2 | `ice-and-rock-break` | No |
| Sandbags and hay burst | Soft, dusty | Arcade | Once | 3 | `sandbags-and-hay-burst` | No |
| Player knocked out | A player is gone | Arcade | Once | 1 | `player-knocked-out` | No |
| Back in the game | Coming back in Continuous | Arcade | Once | 1 | `back-in-the-game` | No |
| One gun up | Next level | Arcade | Once | 1 | `one-gun-up` | No |
| One gun down | Three deaths in a row | Arcade | Once | 2 | `one-gun-down` | No |
| Knife level | Somebody has reached the last level: everybody should hear it | Arcade | Once | 1 | `knife-level` | No |
| Sudden death | After 75 seconds everybody loses health | Arcade | Loop | 1 | `sudden-death` | No |
| Match or round won | Short fanfare | Arcade | Once | 1 | `match-or-round-won` | No |
| Game won | The podium | Arcade | Once | 1 | `game-won` | No |
| Point in Rounds | One of the two points for a round | Arcade | Once | 2 | `point-in-rounds` | No |
| Shot bounces | Rubber Rounds, Trick Shot, Bank Shot. Higher with each bounce | Arcade | Once | 2 | `shot-bounces` | No |
| Poison, cold, stun | Venom, Cold and Stun Rounds take effect | Arcade | Once | 2 | `poison-cold-stun` | No |
| Healing and leech | Life Drain, Life Leech | Arcade | Once | 3 | `healing-and-leech` | No |
| Second life | Somebody gets up again | Arcade | Once | 2 | `second-life` | No |
| Room ambience of the six maps | City, Forest, Mountain, Airship, Harbor, Casino | Arcade | Loop | 3 | `room-ambience-of-the-six-maps` | No |

## Arcade: Sneak

Nothing may give a player away. Steps, punches and slides sound the same for players and strangers, and no sound comes from the side where a player stands. Only shots and what everybody may know are heard clearly.

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Street crowd | Many feet and voices, the same for everybody | Arcade | Loop | 1 | `street-crowd` | No |
| Find yourself | The 6 seconds at the start tick away | Arcade | Once | 2 | `find-yourself` | No |
| Hidden shot | The pistol from the coat | Arcade | Once | 1 | `hidden-shot` | No |
| Crowd takes fright | Screams and running feet after a shot | Arcade | Once | 1 | `crowd-takes-fright` | No |
| Player found | Everybody hears that it was a player | Arcade | Once | 1 | `player-found` | No |
| Stranger hit | Wrong one: dull, a little embarrassing | Arcade | Once | 1 | `stranger-hit` | No |
| Left behind | Somebody drops out on the left edge | Arcade | Once | 2 | `left-behind` | No |
| One bullet each | When all are empty | Arcade | Once | 2 | `one-bullet-each` | No |
| Errands: stand visited | Till, fish, noodles or phone. Must not say whose | Arcade | Once | 2 | `errands-stand-visited` | No |
| Searchlight | Hum and clunk as the light sweeps | Arcade | Loop | 2 | `searchlight` | No |
| Loudspeaker orders | Stand still, get down, run, turn back, to the wall, to the far side | Arcade | Voice | 1 | `loudspeaker-orders` | No |
| Glitch | Digital crackle from the crowd | Arcade | Once | 3 | `glitch` | No |
| Air raid siren | At the start of the kind Air Raid | Arcade | Loop | 1 | `air-raid-siren` | No |
| Bomb falls | Whistle for 1.6 seconds, then the hit | Arcade | Once | 1 | `bomb-falls` | No |
| Race: finish line | Somebody crosses it | Arcade | Once | 1 | `race-finish-line` | No |
| Finders Keepers: gun appears | A soft shimmer. Must not say where or for whom | Arcade | Once | 2 | `finders-keepers-gun-appears` | No |

## Music

| Sound | When it plays | Moment is in | Type | Need | File name | In the game |
| --- | --- | --- | --- | --- | --- | --- |
| Title theme | The opening flight and SEATTLE | Live game | Once | 1 | `title-theme` | No |
| Start screen | Calm loop before the game | Live game | Loop | 2 | `start-screen` | No |
| City by day | Low, in the background | Live game | Loop | 2 | `city-by-day` | No |
| City by night | Synths, darker | Live game | Loop | 1 | `city-by-night` | No |
| Police chase | Grows with the wanted level | Live game | Loop | 1 | `police-chase` | No |
| Air battle | The attack on the airship | Live game | Loop | 1 | `air-battle` | No |
| Empire theme | Captain, guards, the lab | Live game | Loop | 2 | `empire-theme` | No |
| Forest | Almost nothing, then dread when something hunts you | Live game | Loop | 2 | `forest` | No |
| Mountains and village | Warm and lonely | Live game | Loop | 3 | `mountains-and-village` | No |
| Club track | Played inside the club, muffled outside | Live game | Loop | 2 | `club-track` | No |
| Death and hospital | A few falling notes | Live game | Once | 2 | `death-and-hospital` | No |
| Arcade menu | Join screen and map choice | Arcade | Loop | 1 | `arcade-menu` | No |
| Arcade fight | Faster in sudden death and at knife level | Arcade | Loop | 1 | `arcade-fight` | No |
| Arcade sneak | Sparse, nervous | Arcade | Loop | 2 | `arcade-sneak` | No |
| Arcade winner | Podium | Arcade | Once | 2 | `arcade-winner` | No |

## What has to be built around the sounds

- **Code that plays the files**, shared by the live game and the arcade: volume by distance, left and right, dull behind walls and under water, and a limit so that 14 shots a second do not pile up.
- **Settings**: volume for everything, effects, music and voices, and a mute button. The Settings menu has nothing for sound yet.
- **Start on the first key or click.** Browsers do not allow sound before that.
- **Several versions** of what is heard often (steps, shots, hits), or it gets tiring quickly.
- **Subtitles stay.** Spoken lines are already shown as text, so voices can come last.
