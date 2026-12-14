# TOKYO: EMPIRE OF SAKURA — 80-HOUR FULL GAME IMPLEMENTATION PLAN

## Scope preserved from the project database
- UE 5.5 C++ target; 80-hour guided campaign across eight acts.
- 9 districts; 1,000 missions (352 guided-path / 648 optional in the current implementation report); 10,000 collectibles; 110 vehicles; 55 characters; 42 animal species; 4,900 planned voice lines.
- Cinematic target: 7680 × 4320. 8K is a render target, not a verified console frame-rate guarantee.

## Playable loop
1. Explore the current district on foot or by vehicle.
2. Discover a mission giver, collectible, shop or world event.
3. Start a data-driven mission; objectives update from interactables and authored triggers.
4. Complete objectives; award yen and XP; persist the completed mission and campaign progression.
5. Unlock new mission chains, districts, properties, vehicles and character arcs.
6. Save automatically and at mission completion.

## UE5.5 implementation added in this expansion
- `ASakuraWorldInteractable`: reusable Blueprintable world actor for mission starts, collectible pickups, yen rewards and objective advancement. It uses the existing player trace contract (`Interact` function / `Interactable` tag).
- `USakuraMissionSubsystem`: mission completion now awards row-defined yen and XP, marks the mission complete in persistent GameInstance progression, sets the guided campaign clock to the completed mission’s authored hour slot for campaign-path missions, and autosaves. Failure now emits a dedicated `OnMissionFailed` event carrying the failure reason.
- Existing player, vehicle, wildlife, voice, graphics, save, content and controller systems remain in place.

## Authoring a mission giver in Unreal Editor
1. Compile the `TokyoEmpireOfSakura` C++ module in UE 5.5.
2. Place `ASakuraWorldInteractable` in a district level.
3. Set `InteractionKind = StartMission`, enter an existing mission row ID in `MissionId`, and set a player-facing prompt.
4. Ensure the actor's mesh blocks `Visibility` so the player camera trace can focus it.
5. Bind `OnObjectiveChanged`, `OnMissionFinished`, and `OnMissionFailed` to the district HUD / journal widgets.

## Nine-district production schematic
The SVG in `schematics/WORLD_NINE_DISTRICT_SCHEMATIC.svg` shows the district topology and intended connection logic. It is an authoring schematic, not a finished navigable world map. Create each district as a World Partition map with authored roads, pedestrian paths, landmarks, mission spaces, interiors, navmesh, lighting and streaming data.

## Eight-act / 80-hour production gates
| Gate | Campaign hours | Required playable milestone |
|---|---:|---|
| Act I — The First Name | 1–10 | onboarding, first faction, Shinjuku/Shibuya loop |
| Act II — Neon Oaths | 11–20 | district reputation, nightlife, first major rival |
| Act III — The Red Ledger | 21–30 | heists, evidence, police heat and branching outcomes |
| Act IV — Glass Kingdom | 31–40 | Ginza/Roppongi properties, elite faction arc |
| Act V — The Broken Tide | 41–50 | Tokyo Bay/Yokohama maritime missions and dive gameplay |
| Act VI — Mountain of Ash | 51–60 | Touge races, wildlife and mountain boss chain |
| Act VII — Empire of Masks | 61–70 | multi-district faction war, character resolutions |
| Act VIII — Last Sakura | 71–80 | final district convergence, finale and epilogue |

## Remaining production work — not represented as completed
- Author final skeletal meshes, rigs, animation blueprints, facial animation, materials, Niagara effects and MetaSound assets.
- Build all nine production district maps, interiors, roads, traversal links, navmeshes and World Partition streaming cells.
- Implement and playtest all boss encounters, faction combat, police AI, full vehicle handling, mission branching and economy balance.
- Record / license voice performances and music; replace browser TTS placeholders.
- Create and validate the 80 final 8K Level Sequence renders in Unreal Movie Render Queue.
- Run automated gameplay tests, performance profiling and packaged builds on supported target hardware.

## Verification status
The source package can be statically checked here, but this environment does not include Unreal Engine 5.5, a platform SDK, or console hardware. Therefore no Unreal compile, full-game playtest, console certification, or native 8K performance claim is made.