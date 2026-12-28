---
id: heroes-3-pcx
name: "Heroes of Might and Magic III PCX"
also_known_as: ["H3 PCX"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pcx"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "Linux"]
developers: ["New World Computing"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Heroes of Might and Magic III PCX

Still pictures of the strategy game Heroes of Might and Magic III, such as backgrounds and portraits. They have the ending of the well-known [PCX](../p/pcx.md) format, but nothing else in common with it. The files lie in the game's `.lod` archives.

## How to recognise it

A real PCX file starts with the byte 0x0A. Here the file starts with three 4-byte numbers: a size, the width and the height. The size is width × height, or three times that.

## Versions and variants

| Size field | Pixels |
|---|---|
| width × height | palette numbers, with a palette at the end |
| width × height × 3 | blue, green, red |

## What opens it

| Program | What it does |
|---|---|
| [VCMI](https://github.com/vcmi/vcmi) | an open engine for the game. Its repository has files for Claude (`.claude/skills`), and a few commits are marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`CBitmapHandler.cpp`](https://github.com/vcmi/vcmi/blob/39c550700261f64216d3b5a01fb4e23acc6f3462/clientsdl2/render/CBitmapHandler.cpp) of VCMI: function `loadH3PCX`
- [Pictures, palettes, fonts and object masks](https://github.com/sushi-shi/homm3-decomp/blob/925b39e66a058ce7fb52765c294f8943d178b3ac/docs/formats/images.md) of homm3-decomp: the format in words

## Samples

None recorded yet.

## Original software

- [demo of The Restoration of Erathia](https://archive.org/details/HeroesOfMightAndMagicIiiTheRestorationOfErathia), Windows, 1999 (`h3demo.exe`)
- [The Restoration of Erathia](https://archive.org/details/heroes-of-might-and-magic-iii-the-restoration-of-erathia-usa-europe), Windows, a Scandinavian release of 2006
- [Heroes III Complete, demo](https://archive.org/details/heroes_3_complete_demo), Macintosh, 2000
- [Heroes III for Linux](https://archive.org/details/Heroes_of_Might_and_Magic_III_Linux), 1999

None of them was opened for this page.

## Related formats

- [PCX](../p/pcx.md): the format that shares the ending; the game reads real PCX files too, when they lie outside its archives
- [Heroes of Might and Magic II ICN](../h/heroes-2-icn.md): sprites of the game before

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the pixels in bytes |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | size | pixels, from the top left, row after row, without filling bytes |
| 12 + size | 768 | only with palette: 256 colours, red, green, blue |

If the size is width × height, each pixel is one byte, a palette number. If it is three times that, each pixel has three bytes: blue, green, red.

In VCMI, a picture whose palette colour 0 is (255, 0, 255) gets three special colours: 0 is clear, 1 is black with opacity 32 of 255, and 4 is black with opacity 128 of 255. If colour 0 is something else, a palette colour that is exactly cyan (0, 255, 255) is clear. In pictures with three bytes for each pixel, cyan is clear too.

## Open questions and notes

- The [reader of homm3-tiled](https://github.com/galargh/homm3-tiled/blob/35b3652ca879e9977dcb24c3a1f251adeb2cbfad/src/extract-lod.ts) takes the palette from behind the header instead of the end of the file, and handles the colours of the other kind differently too. VCMI and homm3-decomp agree with each other.

## Sources

- [`CBitmapHandler.cpp`](https://github.com/vcmi/vcmi/blob/39c550700261f64216d3b5a01fb4e23acc6f3462/clientsdl2/render/CBitmapHandler.cpp)
- [Pictures, palettes, fonts and object masks](https://github.com/sushi-shi/homm3-decomp/blob/925b39e66a058ce7fb52765c294f8943d178b3ac/docs/formats/images.md)
