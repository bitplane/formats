---
id: reunion-graphic
name: "Reunion graphic"
also_known_as: ["SpidyGfx"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pic"]
mime_types: []
platforms: []
developers: ["Amnesty Design"]
first_released: "1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["reunionGraphic"]
opened_by: "open tool"
status: researched
needs: []
---

# Reunion graphic

Pictures from Reunion (1994), a space game published by Grandslam. They have 256 colours.

## How to recognise it

Begins with the text `SpidyGfx`. The extension is `.pic`.

Names other tools give it: `Reunion graphics`.

## Versions and variants

Only one is known.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| [pic2ppm](https://www.vidarholen.net/contents/junk/reunionpic.html) (C) | converts to PPM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Reunion .PIC file format](https://www.vidarholen.net/contents/junk/reunionpic.html), Vidar Holen: worked out from the game's files

## Samples

- [dexvert samples: reunionGraphic](https://sembiance.com/fileFormatSamples/image/reunionGraphic/)

## Original software

None recorded yet.

## Related formats

- [PCX](../p/pcx.md): packed in the same way

## Technical specification

- `SpidyGfx`
- the width and the height, 2 bytes each, little-endian
- the pixels. A byte below `C0` is a pixel. From `C0` on, the lower six bits say how often the next byte is repeated
- one byte of unknown meaning
- 256 colours, 3 bytes each

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Reunion_(video_game)>
- [wuimg: `src/lib/pcx.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pcx.c)
- <https://www.vidarholen.net/contents/junk/reunionpic.html>
