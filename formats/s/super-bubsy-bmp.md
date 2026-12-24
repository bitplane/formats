---
id: super-bubsy-bmp
name: "Super Bubsy BMP pictures"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bmp"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Super Bubsy BMP pictures

Pictures of the Windows game Super Bubsy. In spite of the ending they have nothing to do with [BMP](../b/bmp.md): they have a header of 8 bytes and packed pixels. The colours come from a separate palette file.

## How to recognise it

There is no signature. The number at offset 4 is the length of the file less 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures, with the palette `ENDMOVIE.PAL` of the game if it finds it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_FST_4_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FST_4_BMP.java): the header and the packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the Windows format with the same ending

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | number of packed bytes |
| 6 | 2 | 3 or 4, perhaps the kind of packing |
| 8 | | packed pixels, numbers of colours, top row first |

**Packing.** The reader has two states: normal, and "remembering" a code and a pixel. Each row starts in the normal state.

In the normal state:

| Code | What follows |
|---|---|
| 0 | one byte: that pixel once |
| 1–127 | one byte: that pixel, code + 1 times |
| 128–255 | one byte: that pixel once; the code and the pixel are now remembered |

While a code is remembered:

| Code | Meaning |
|---|---|
| 0 | back to normal |
| 1–127 | as in the normal state: the next byte, code + 1 times; the remembered code stays |
| the remembered code | the remembered pixel once |
| 192, if it isn't the remembered code | back to normal |
| any other from 128 on | the code itself is a pixel |

**Palette:** Game Extractor reads 256 colours of 4 bytes (red, green, blue and one more) from offset 24 of the palette file.

## Open questions and notes

- A search of public code found no other reader.
- The packing looks like something worked out from a few files rather than from the game's code: a pixel can have a value under 128 only in the normal state, and 192 has a special meaning only at times. The two values 3 and 4 at offset 6 may stand for two different packings.

## Sources

- Date: no source
- [Game Extractor, `Viewer_FST_4_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_FST_4_BMP.java)
