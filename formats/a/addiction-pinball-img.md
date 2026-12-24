---
id: addiction-pinball-img
name: "Addiction Pinball IMG picture"
also_known_as: ["IMG"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["img"]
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

# Addiction Pinball IMG picture

Pictures with 8 bits per pixel from the PC game Addiction Pinball. The colours are in palette files that the picture names by number.

## How to recognise it

The file starts with `IMG` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the picture and finds the palette file by its number |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_ANB_LZPK_IMG_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ANB_LZPK_IMG_IMG.java): the picture and the palette file

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | `IMG ` |
| 4 | width |
| 6 | height |
| 8 | not known |
| 10 | number of the palette |
| 12 | 4 bytes, not known |
| 16 | pixels, one byte each, top row first |

The palette file is called after the number, with a letter behind it: `<number>_<letter>.pal`.

| Offset | Meaning |
|---|---|
| 0 | `CM` |
| 2 | length of the colours, 768 |
| 4 | 2 bytes, not known |
| 6 | 256 colours: red, green, blue |

Some pictures hold depth values instead of colours. Their names contain "depth". The reader shows them as greys.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_ANB_LZPK_IMG_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ANB_LZPK_IMG_IMG.java)
