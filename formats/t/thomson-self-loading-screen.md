---
id: thomson-self-loading-screen
name: "Thomson self-loading screen"
also_known_as: ["png2mo5 picture", "GrafX2 autoloading BIN"]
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
needs: ["date", "samples", "documentation"]
---

# Thomson self-loading screen

A picture for Thomson home computers that needs no viewer. It is a binary file whose records load straight into the video memory; between them, single bytes switch from one half of that memory to the other. GrafX2 and png2mo5 write such files.

## How to recognise it

The file starts with a byte 0, the length 1 and the address `E7C3` (TO machines) or `A7C0` (MO machines), high byte first. A record of 8,000 to 8,192 bytes for address `4000` (TO) or `0000` (MO) follows.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 8,000 bytes in each half | for TO7, TO7/70 and MO5, with their fixed colours | [GrafX2](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c) |
| 8,064 bytes in each half | for the later machines; the last 64 bytes have colours, a comment and the screen mode | as above |
| png2mo5 | four records of 1, 8,000, 1 and 8,000 bytes for the MO5 | [note on png2mo5](https://aminet.net/gfx/conv/mo5_sdk-mos.readme) |

## What opens it

| Program | What it does |
|---|---|
| [GrafX2](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c) | reads and writes it |
| png2mo5 (Shinra) | makes it from a PNG picture; a [version for MorphOS](https://aminet.net/gfx/conv/mo5_sdk-mos.readme) is on Aminet |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GrafX2: `motoformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c): reader and writer
- [Aminet: `mo5_sdk-mos.readme`](https://aminet.net/gfx/conv/mo5_sdk-mos.readme): the four records of png2mo5, with their addresses

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Thomson MAP picture (SAVEP, TO-SNAP, PPM, Graffiti)](../t/thomson-map.md): the usual, packed picture file

## Technical specification

All numbers are high byte first. A record is a byte 0, a length of 2 bytes, an address of 2 bytes and the data. The end is `FF`, two bytes 0 and a start address of 2 bytes.

1. One byte for the port at `E7C3` or `A7C0`, with bit 0 set: the half with the shapes. GrafX2 writes `65` on TO and `51` on MO.
2. The shapes, 40 bytes for each of 200 lines, from the top.
3. The same byte with bit 0 clear: the half with the colours.
4. The colours, in the same way.

In a record of 8,064 bytes, bytes 8,000 to 8,031 are 16 colours of 2 bytes, bytes 8,032 to 8,063 are a comment. The last byte of the comment is a digit for the mode: 0 for 40 columns, 1 for 80 columns, 2 for bitmap 4, 3 for bitmap 16. Nothing is packed. How the two halves make pixels is told under [Thomson MAP picture (SAVEP, TO-SNAP, PPM, Graffiti)](../t/thomson-map.md).

Pictures of png2mo5 have 320 × 200 pixels with two of the 16 fixed colours in every 8 × 1 pixels.

## Open questions and notes

- GrafX2 writes the start address 0, so the computer returns to BASIC.
- Another program with the name png2mo5 on GitHub makes a bare picture that doesn't load itself.

## Sources

- Date: no source
- [GrafX2: `motoformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/motoformats.c)
- [Aminet: `mo5_sdk-mos.readme`](https://aminet.net/gfx/conv/mo5_sdk-mos.readme)
