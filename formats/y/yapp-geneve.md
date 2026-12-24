---
id: yapp-geneve
name: "YAPP picture (Geneve 9640)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Geneve 9640"]
developers: ["Alexander Hulpke"]
first_released: ">=1987"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software"]
---

# YAPP picture (Geneve 9640)

The picture of YAPP, a painting program by Alexander Hulpke for the Geneve 9640. It follows the layout of MyArt, but can also hold pictures with 424 lines.

## How to recognise it

There is no fixed signature. In byte 1 the bits 1, 3, 4 and 5 are set and bit 0 is clear (bit 0 is the lowest).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| YAPP | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats): byte 1 and the order of the lines

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MyArt picture (Geneve 9640)](../m/myart-geneve.md): the layout it follows
- [FRACTALS! picture (Geneve 9640)](../f/fractals-geneve.md): a relative with a second kind of run

## Technical specification

The file is laid out like a [MyArt picture](../m/myart-geneve.md): background colour, mode byte, 16 colours in graphics 6, and runs. Byte 1:

| Bit | Meaning |
|---|---|
| 7 | 0 for an interlaced picture with 424 lines, 1 for 212 lines |
| 6 | should be 1; 0 means that the picture was stored in the wrong mode to save space |
| 3 to 5 | always 1 |
| 2 | 1 for graphics 7, 0 for graphics 6 |
| 1 | always 1 |
| 0 | always 0 |

An interlaced picture has its lines in the order of the screen, not as two halves.

## Open questions and notes

- One search of public code found no open reader.

## Sources

- Date: [Wikipedia: Geneve 9640](https://en.wikipedia.org/wiki/Geneve_9640)
- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats)
