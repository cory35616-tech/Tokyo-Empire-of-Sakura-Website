# TOKYO: EMPIRE OF SAKURA — Premium Game Showcase

A responsive, cinematic website wired to the repository's authored game-design data. This is a website showcase and project presentation, not the Unreal Engine game executable.

## Run locally
- Requires Node.js 18 or newer.
- Run `npm start` and open `http://localhost:3000`.
- No package installation is required; the server uses Node's built-in modules.

## Data-driven website sections
- **World / District intelligence:** reads `content/districts.json` (9 authored districts, landmarks, shops, factions, wildlife, music and weather).
- **Wildlife field guide:** reads `content/animals.json` (42 animal species with biome, behavior, audio and interaction fields).
- **Character archive:** reads `content/showcase-characters.json`, a validated export of the complete records available in `content/characters.json` (32 complete records).
- **Campaign archive:** reads `content/showcase-story.json` (8-act / 80-hour production plan) and `content/showcase-hours.json` (52 complete hour records extracted from the current source file).
- **Gameplay / tech:** links to the repository's implementation plan and engine documentation.

## Source data integrity notes
The content index and production plan describe a target of 55 characters and 80 campaign hours. At the time this showcase was wired, `content/characters.json` ended partway through character CH_033, so only the first 32 complete character records were exported to the website. `content/hours.json` ended partway through hour 53, so only complete records for hours 1–52 were exported. The original source files were not overwritten. Missing records are not fabricated.

## Unreal Engine accuracy
The site presents the UE 5.5 / 8K / Lumen / Nanite direction as project targets and links to the technical planning documents. The website itself does not prove that the Unreal project compiles, that a complete playable game exists, or that console / 8K performance has been verified. Final in-engine renders and playtest evidence should replace concept artwork as they become available.
