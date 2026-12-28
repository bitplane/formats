---
id: microvision-gpc
name: "MicroVision GPC picture"
also_known_as: ["GTX"]
kinds: ["raster"]
extensions: ["gtx"]
mime_types: []
platforms: ["Windows"]
developers: ["MicroVision"]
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

# MicroVision GPC picture

A plain 32-bit picture of the Japanese visual novel engine of MicroVision. There is a second kind that no open reader can show.

## How to recognise it

The file starts with `GPC0`.

## Versions and variants

| Bit set in the number at 0x0C | Contents |
|---|---|
| 0x2000 | 32-bit colours, not packed |
| 0x1000 | known only by its header; GARbro reports the size and stops |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the kind with bit 0x2000 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MicroVision/ImageGPC.cs)

## Samples

None recorded yet.

## Original software

- [Ginga Eiyuu Densetsu](https://archive.org/details/ginga_eiyuu_densetsu_2008) (MicroVision, October 2008, Windows)
- [Legend of the Galactic Heroes](https://archive.org/details/legend-of-the-galactic-heroes_202603) (MicroVision, 2008, Windows)

The sources name no game, so it isn't known whether these have such pictures. None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The first header has 0x40 bytes; only the number at 0x0C (2 bytes) is used. A second header follows at 0x40. It has 0x30 bytes in the kind 0x1000 and 0x50 bytes in the kind 0x2000. GARbro tests bit 0x1000 first.

| Offset in the second header | Size | Meaning |
|---|---|---|
| 0x10 | 2 | width |
| 0x12 | 2 | height |
| 0x14 | 2 | must be 1 in the kind 0x2000 |

The meaning of the other fields isn't known.

In the kind 0x2000 the pixels start at 0x90: blue, green, red, alpha, one byte each, top row first.

## Open questions and notes

- How the pixels of the kind 0x1000 are stored isn't known.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MicroVision/ImageGPC.cs)
