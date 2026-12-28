---
id: hvsi-pnt
name: "High Voltage PNT texture"
also_known_as: ["HVSIPNT", "PNT"]
kinds: ["raster", "texture"]
extensions: ["pnt"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2005"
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

# High Voltage PNT texture

Textures with 8 bits per pixel from the PlayStation 2 game Codename: Kids Next Door – Operation: V.I.D.E.O.G.A.M.E. The pixels are stored in the mixed order that the console uses.

## How to recognise it

The file starts with `HVSIPNT` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_JAM_FSTA_PNT_HVSIPNT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_JAM_FSTA_PNT_HVSIPNT.java): header, palette and pixels

## Samples

None recorded yet.

## Original software

- [Codename: Kids Next Door – Operation: V.I.D.E.O.G.A.M.E.](https://archive.org/details/codename-kids-next-door-operation-v.-i.-d.-e.-o.-g.-a.-m.-e._202102), PlayStation 2, image of the European disc
- [Codename: Kids Next Door – Operation: V.I.D.E.O.G.A.M.E.](https://archive.org/details/codename-kids-next-door-operation-v.-i.-d.-e.-o.-g.-a.-m.-e..-nintendo-game-cube), GameCube

Neither was opened for this page.

## Related formats

- [TIM2](../t/tim2.md): Sony's own format for such textures

## Technical specification

Numbers are stored with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `HVSIPNT` and a zero |
| 8 | 4 | 1 |
| 12 | 4 | length of the file |
| 16 | 2 | not known |
| 18 | 2 | width |
| 20 | 2 | height |
| 22 | 38 | among them width and height again and the number of colours |
| 60 | 4 | place of the palette |
| 64 | 4 | place of the pixels |

The palette has 256 colours of 4 bytes: red, green, blue, opacity. The pixels are one byte each. They are in the PlayStation 2's order for 8-bit textures, in which blocks of 16 × 4 pixels are mixed; the reader has a routine that puts them back in rows.

## Open questions and notes

- The name in the signature looks like that of the maker, High Voltage Software. The source doesn't say so.
- A search of public code found no other reader.

## Sources

- Date: [scans of the case at archive.org](https://archive.org/details/Codename-Kids-Next-Door-Operation-V.I.D.E.O.G.A.M.E.-ps2-hiresscans)
- [Game Extractor, `Viewer_JAM_FSTA_PNT_HVSIPNT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_JAM_FSTA_PNT_HVSIPNT.java)
