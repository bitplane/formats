---
id: homeworld-2-rot
name: "Homeworld 2 ROT"
also_known_as: []
kinds: ["texture"]
extensions: ["rot"]
mime_types: []
platforms: ["Windows"]
developers: ["Relic Entertainment"]
first_released: "2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["homeWorld2ROTGraphics"]
opened_by: "open tool"
status: researched
needs: []
---

# Homeworld 2 ROT

Textures of the game Homeworld 2, by Relic Entertainment.

## How to recognise it

IFF files: `FORM`, with `HEAD` at offset 8 (TrID, from 12 files).

Names other tools give it: `HomeWorld 2 ROT Graphics`, `Home World 2 - ROT graphics`.

## Versions and variants

| Encoding | Pixels | Source |
|---|---|---|
| `0x0400` | plain, 4 bytes each | wuimg |
| `0x0406` | packed, not understood | wuimg |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: the plain kind only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: homeWorld2ROTGraphics](https://sembiance.com/fileFormatSamples/image/homeWorld2ROTGraphics/)

## Original software

- Homeworld 2, a game for Windows

## Related formats

None recorded yet.

## Technical specification

From wuimg: the chunks have big-endian lengths, but what they hold is little-endian. `HEAD` has the width, height, encoding and number of sizes. Each `MLVL` chunk has one size of the picture: its number, width, height, length and pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Homeworld_2>
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Home World 2 - ROT graphics)
