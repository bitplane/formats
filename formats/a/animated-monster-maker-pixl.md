---
id: animated-monster-maker-pixl
name: "Awesome Animated Monster Maker PIXL picture"
also_known_as: ["PIXL"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pixl"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Awesome Animated Monster Maker PIXL picture

Bare 8-bit pictures from the resource files of the program Awesome Animated Monster Maker. The palettes are separate resources of the type `pltt`.

## How to recognise it

Nothing marks the picture. In the resource file its type is `PIXL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the resource file and shows pictures with one of its palettes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_IEF_INDX_PIXL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IEF_INDX_PIXL.java): picture and palette

## Samples

None recorded yet.

## Original software

- [Awesome Animated Monster Maker](https://archive.org/details/Awesome_Animated_Monster_Maker_Houghton_Mifflin_Interactive_AMM631BE-CD_1995), Houghton Mifflin Interactive, disc image. Its files are dated up to June 1996
- [Awesome Animated Monster Maker Ultra Edition](https://archive.org/details/awesome-animated-monster-maker-ultra-edition), ImaginEngine, 1997, disc image. It holds a resource file `ULTRA.IEF`
- [Awesome Animated Monster Maker Math](https://archive.org/details/awesome-animated-monster-maker-math), ImaginEngine, 1998

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width, high byte first |
| 2 | 2 | height, high byte first |
| 4 | | pixels, one byte each, top row first |

A palette (`pltt`) holds 256 colours of four bytes: red, green, blue and a byte that isn't used.

## Open questions and notes

- The picture doesn't say which palette it needs.
- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_IEF_INDX_PIXL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IEF_INDX_PIXL.java)
