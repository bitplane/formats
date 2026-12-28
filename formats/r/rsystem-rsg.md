---
id: rsystem-rsg
name: "RSystem RSG picture"
also_known_as: ["RSG"]
kinds: ["raster"]
extensions: ["rsg"]
mime_types: []
platforms: ["Windows"]
developers: ["RSystem"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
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

# RSystem RSG picture

A picture with 24 bits per pixel from Windows visual novels made with the RSystem engine. It is packed in chunks of up to 16 pixels.

## How to recognise it

The file starts with `RS` and two zeroes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/RSystem/ImageRSG.cs): header and packing, with the date

## Samples

None recorded yet.

## Original software

Not found. The titles and makers on archive.org have no copy of Kikaijikake no Yakata (Berserker Freyja, 2003), the game that GARbro names.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `RS`, 0, 0 |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 4 | number of chunks |
| 0x0C | | chunks |

A chunk starts with one byte. Its lower 4 bits plus 1 are the number of pixels. Its upper 4 bits are the kind:

| Kind | Meaning |
|---|---|
| 0 | plain pixels, 3 bytes each |
| 1 | one pixel follows and is repeated |
| 4 | a copy. 2 bytes with the distance follow. It counts pixels, and 1 is the pixel before |
| 8 | small differences. For each pixel 2 bytes follow |

In kind 8 the number of 2 bytes holds three differences with sign: 5 bits for blue at the top, then 5 bits for green, then 6 bits for red. Each one is added to the same colour of the pixel before. Sums above 255 or below 0 start again at the other end.

Pixels are blue, green, red. The top row comes first, without padding.

## Open questions and notes

- GARbro skips a chunk of any other kind and reads the next byte as a new chunk.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageRSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/RSystem/ImageRSG.cs)
