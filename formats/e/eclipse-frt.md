---
id: eclipse-frt
name: "Eclipse picture file (FRT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["frt"]
mime_types: []
platforms: []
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
needs: ["date", "specification", "second reader"]
---

# Eclipse picture file (FRT)

Pictures in 256 colours from a game with the name Eclipse. One file has a row of them, each with its own palette.

## How to recognise it

The file begins with the letters `FRT`, and has them again at 0x2D, where the first picture starts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV game tool](https://nihav.org/game_tool.html) | takes the pictures out as PPM files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/archives/eclipse.rs`: a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCX](../p/pcx.md): packs its pixels in the same way

## Technical specification

Numbers have the low byte first.

**Head**, 0x2D bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `FRT` |
| 3 | 40 | unknown |
| 0x2B | 2 | number of pictures |

The pictures follow, one straight after the other. Each has a head of the same form:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `FRT` |
| 3 | 40 | unknown |
| 0x2B | 2 | 1 |
| 0x2D | 1 | unknown |
| 0x2E | 2 | width |
| 0x30 | 2 | height |
| 0x32 | 4 | size of the packed pixels |
| 0x36 | 768 | palette: 256 colours, red, green and blue, 0 to 63 |
| 0x336 | | packed pixels |

**Packing.** A byte below 0xC0 is a pixel. From 0xC0 on, the lower 6 bits are a count, and the next byte is the pixel to repeat. The rows go from the top down. The reader doesn't stop at the end of a row, so a run may go on in the next one.

## Open questions and notes

- The voices of the game are in files with the ending `.fvt`: `FVT`, the number of sounds (2), and for each sound the text `ECLIPSE`, 3 unknown bytes, the size (4) and a VOC file.
- The format list of the tool only says "Eclipse game". There are several games with this name.
- Still to find: maker and year of the game
- Still to find: meaning of the head's unknown bytes

## Sources

- Date: no source
- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
