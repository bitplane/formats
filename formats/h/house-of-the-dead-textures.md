---
id: house-of-the-dead-textures
name: "House of the Dead textures"
also_known_as: []
kinds: ["texture"]
extensions: ["vmc", "vram"]
mime_types: []
platforms: ["Windows"]
developers: ["Sega"]
first_released: "1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["houseOfTheDeadTextures"]
opened_by: "open tool"
status: researched
needs: []
---

# House of the Dead textures

Textures of the Windows version of The House of the Dead, a game by Sega.

## How to recognise it

Extension `.vmc` or `.vram`. No signature was found.

Names other tools give it: `The House of the Dead textures`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: houseOfTheDeadTextures](https://sembiance.com/fileFormatSamples/image/houseOfTheDeadTextures/)

## Original software

- The House of the Dead, a game for Windows

## Related formats

None recorded yet.

## Technical specification

From wuimg: a file made of named chunks. The `BODY` chunk has the length of its header, width, height, bits per pixel and four masks that tell which bits belong to which colour. The plain pixels follow.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_House_of_the_Dead_(video_game)>
- [wuimg: `src/lib/piff.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/piff.c)
