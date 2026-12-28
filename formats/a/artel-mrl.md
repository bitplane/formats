---
id: artel-mrl
name: "Artel MRL picture"
also_known_as: ["MRL", "MuMRL"]
kinds: ["raster"]
extensions: ["mrl"]
mime_types: []
platforms: ["Windows"]
developers: ["Artel"]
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

# Artel MRL picture

A picture of the visual novel engine Artel ADVG. Its bytes are stored as XOR differences, and runs of zeroes are shortened.

## How to recognise it

The file starts with `MuMRL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMRL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Artel/ImageMRL.cs): header and unpacking

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Artel as the maker, also in Japanese. The address of the maker's site was not found.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 5 | `MuMRL` |
| 0x05 | 3 | not known |
| 0x08 | 1 | flags: bit 3 = with opacity |
| 0x09 | 3 | not known |
| 0x0C | 2 | bytes per pixel, without the opacity: 1 or 3 |
| 0x0E | 2 | not known |
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x18 | | palette (only with one byte per pixel), then the packed data |

The palette has 256 colours: blue, green, red and an unused byte.

**Unpacking**, in this order:

1. XOR the packed bytes with a counter that starts at 8 and grows by 1 for each byte.
2. A byte other than 0 is a plain byte. After a 0 comes a number: the run has that many zeroes plus one. If the number is 255, the next byte is added to it too, and so on.
3. XOR each byte with the finished byte before it. This runs through all planes without a new start.

The result is one plane after another: blue, green, red and opacity, or the numbers of the colours and the opacity. The bottom row comes first.

## Open questions and notes

- GARbro sets aside room for one plane only when a picture has 256 colours and opacity, although it reads the opacity from a second plane. It isn't clear that such files were tested.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageMRL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Artel/ImageMRL.cs)
