---
id: quake-sprite
name: "Quake sprite (SPR / SP2)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr", "spr32"]
mime_types: []
platforms: []
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["idSoftwareSprite"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Quake sprite (SPR / SP2)

No description yet.

## How to recognise it

Names other tools give it: `ID Software Sprite format`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: Quake and Half-Life .spr, first picture of each group; .sp2 only points at PCX files |
| gameextractor | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Quake_(video_game)>

## Samples

- [dexvert samples: idSoftwareSprite](https://sembiance.com/fileFormatSamples/image/idSoftwareSprite/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_(video_game)>
- [wuimg: `src/lib/quake.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/quake.c)
- [dexvert: `src/format/image/idSoftwareSprite.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/idSoftwareSprite.js)
