---
id: agsi-til
name: "AGSI TIL tiled picture"
also_known_as: ["TIL"]
kinds: ["raster"]
extensions: ["til"]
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

# AGSI TIL tiled picture

A picture that is cut into tiles, with an alpha value for each pixel. GARbro calls it the tiled picture of AGSI and keeps it with the formats of the Japanese maker F&C.

## How to recognise it

The file starts with `TIL0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTIL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageTIL.cs): the only reader found. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

- [Majokko a la Mode: Majo no Natsuyasumi](https://archive.org/details/majokabe), F&C, February 2004, Windows, edition for all, disc image. Not checked that it has this format.

## Related formats

- [F&C MCG picture](../f/f-and-c-mcg.md): a picture that GARbro keeps in the same group

## Technical specification

All numbers have the low byte first and are four bytes long.

| Offset | Meaning |
|---|---|
| 0x00 | `TIL0` |
| 0x04 | width |
| 0x08 | height |
| 0x0C | width of a tile |
| 0x10 | height of a tile |
| 0x14 | the tiles |

The tiles go from left to right and from top to bottom. A tile is a list of its rows. Each row has:

| Offset | Meaning |
|---|---|
| 0 | length of this row's data, with this number |
| 4 | 0: the row is empty |
| 8 | first pixel |
| 12 | number of pixels |
| 16 | the pixels: blue, green, red, alpha |

Everything outside the stored pixels is transparent. GARbro only reads as many whole tiles as fit into the width and height.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageTIL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/FC01/ImageTIL.cs)
