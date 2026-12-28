---
id: fighting-force-pbl
name: "Fighting Force PBL texture"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["pbl"]
mime_types: []
platforms: ["Windows"]
developers: ["Core Design"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Fighting Force PBL texture

Textures of the PC version of the game Fighting Force, kept in its `.wad` archives: a palette and 8-bit pixels, always 256 pixels wide.

## How to recognise it

There is no signature. The length of the file minus 512 can be divided by 256.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_WAD_5_PBL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_5_PBL.java): the whole layout
- [XeNTaX wiki backup, page "Fighting Force WAD"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml): the archive the files come from; it says nothing about PBL

## Samples

None recorded yet.

## Original software

- [Fighting Force](https://archive.org/details/fighting-force-with-music-and-intro-eng-pc.w), Windows, image of the English disc
- [Fighting Force](https://archive.org/details/fighting-force_202408), Windows, the installed game; its folder `WADS` holds the archives of 1997, such as `ALANA.WAD` and `CHARS11.WAD`
- [Fighting Force](https://archive.org/details/fighting-force-pc-cd-1997), Windows, 1997, a version that runs without being installed; perhaps a changed copy

None of them was opened for this page.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 512 | palette: 256 colours of 2 bytes |
| 512 | 256 × height | one byte per pixel, the number of a colour |

A colour has the low byte first: red in bits 0 to 4, green in 5 to 9, blue in 10 to 14, and bit 15 for the opacity. This is the order of the PlayStation's graphics.

The file doesn't give the size. The width is 256, and the height is what is left: the length of the file minus 512, divided by 256.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: [the game at archive.org](https://archive.org/details/fighting-force-pc-cd-1997)
- Date: no source
- [Game Extractor, `Viewer_WAD_5_PBL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_5_PBL.java)
- [XeNTaX wiki backup, page "Fighting Force WAD"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)
