---
id: thomson-screen-pair
name: "Thomson screen pair (files P and C)"
also_known_as: ["TGA2Teo picture"]
kinds: ["raster"]
extensions: ["bin"]
mime_types: []
platforms: ["Thomson TO", "Thomson MO"]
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
needs: ["date", "samples", "original software", "documentation"]
---

# Thomson screen pair (files P and C)

A full screen of a Thomson home computer in two files, one for each half of the video memory. The names end in P (from "forme", the shape) and in C (colour). The tool TGA2Teo makes them.

## How to recognise it

Both files end in `.bin` and have the same length: 8,004, 8,008 or 8,032 bytes. The last letter before the ending is P in one and C in the other.

## Versions and variants

| Length | What it holds | Source |
|---|---|---|
| 8,004 bytes | 2 colours: 80 columns, 640 × 200 | [GrafX2](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c) |
| 8,008 bytes | 4 colours: bitmap 4, 320 × 200 | as above |
| 8,032 bytes | 16 colours: bitmap 16, 160 × 200, or 40 columns, 320 × 200 | as above |

## What opens it

| Program | What it does |
|---|---|
| [GrafX2](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c) | reads the pair; with 16 colours it takes bitmap 16 if the file P is opened, and 40 columns if the file C is opened |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GrafX2: `motoformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c): the test of the length and the reader

## Samples

None recorded yet.

## Original software

Not found. TGA2Teo was looked for by name in the titles of archive.org.

## Related formats

- [Thomson MAP picture (SAVEP, TO-SNAP, PPM, Graffiti)](../t/thomson-map.md): the usual, packed picture file

## Technical specification

Each file starts with 8,000 bytes of one half of the video memory, 40 bytes for each of 200 lines, from the top. Nothing is packed. Then come 2, 4 or 16 colours of 2 bytes, high byte first: blue in bits 8 to 11, green in bits 4 to 7, red in bits 0 to 3. Both files carry the colours.

How the two halves make pixels is told under [Thomson MAP picture (SAVEP, TO-SNAP, PPM, Graffiti)](../t/thomson-map.md).

## Open questions and notes

- With 16 colours nothing in the files tells bitmap 16 from 40 columns. GrafX2 takes bitmap 16 when the P file is opened and 40 columns when the C file is.
- retro-image's notes add that bare copies of the video memory, saved with `SAVEM`, have no fixed address or length.

## Sources

- Date: no source
- [GrafX2: `motoformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c)
