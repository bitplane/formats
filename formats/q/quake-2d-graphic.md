---
id: quake-2d-graphic
name: "Quake 2D graphic (LMP)"
also_known_as: ["LMP"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["lmp"]
mime_types: []
platforms: []
developers: ["id Software"]
first_released: "1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["quakeGFXLMP"]
opened_by: "open tool"
status: researched
needs: []
---

# Quake 2D graphic (LMP)

Pictures for menus and the status bar in the game Quake by id Software (1996). They have 256 colours.

## How to recognise it

There is no signature. The extension is `.lmp`. The first eight bytes are the width and height, and the file is that many pixels longer. Two files with this extension are not pictures: `palette.lmp` has the game's 256 colours, and `colormap.lmp` has tables for light.

## Versions and variants

Only one is known.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| lmp2ppm | used by dexvert to convert |
| Noesis | used by dexvert to convert |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture in grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LMP](https://quakewiki.org/wiki/.lmp), Quake Wiki
- [`wad.h`](https://github.com/id-Software/Quake/blob/master/WinQuake/wad.h), id Software: the structure `qpic_t` in the game's own source
- [Game Extractor, `Viewer_WAD_WAD2_LMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_WAD2_LMP.java): the same layout, in the game Eternal War: Shadows of Light

## Samples

- [dexvert samples: quakeGFXLMP](https://sembiance.com/fileFormatSamples/image/quakeGFXLMP/)

## Original software

None recorded yet.

## Related formats

- [Quake sprite](../q/quake-sprite.md), [Quake 2 texture](../q/quake-2-texture.md)

## Technical specification

The width and the height come first, 4 bytes each and little-endian. Then come the pixels, one byte each, row by row from the top. The colours are in `palette.lmp`, which has 768 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_(video_game)>
- [wuimg: `src/lib/quake.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/quake.c)
- [dexvert: `src/format/image/quakeGFXLMP.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/quakeGFXLMP.js)
- <https://quakewiki.org/wiki/.lmp>
- <https://github.com/id-Software/Quake/blob/master/WinQuake/wad.h>
- [Game Extractor, `Viewer_WAD_WAD2_LMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_WAD2_LMP.java)
