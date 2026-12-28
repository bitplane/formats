---
id: rave-rcg
name: "Rave RCG picture"
also_known_as: ["RCG"]
kinds: ["raster"]
extensions: ["rcg"]
mime_types: []
platforms: ["Windows"]
developers: ["Rave", "Violet Plan"]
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

# Rave RCG picture

A picture with 24 or 32 bits per pixel from Windows visual novels of Rave. There are two simpler kinds with the same ending, which GARbro calls "Sweet Stuff" and "Violet Plan".

## How to recognise it

Rave's own kind starts with the bytes `18 00`, then `R1`. The others have no signature. GARbro goes by the ending `.rcg` and the sizes.

## Versions and variants

| Kind | Name in GARbro | Header | Pixels |
|---|---|---|---|
| plain | Sweet Stuff | 4 bytes | not packed |
| R0 | Violet Plan | 8 bytes | plain or in [zlib](https://www.zlib.net/) |
| R1 | Rave | 24 bytes | in zlib |

The names R0 and plain are not in the files. R0 is GARbro's name.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Rave/ImageRCG.cs): all three kinds

## Samples

None recorded yet.

## Original software

No game was found as an item of its own. The Internet Archive was searched by maker, and no site of the makers was found.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The top row comes first in all kinds, without padding.

**Plain kind**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | width |
| 0x02 | 2 | height |
| 0x04 | | pixels: blue, green, red |

The length of the file is width × height × 3 + 4.

**R0**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | width |
| 0x02 | 2 | height |
| 0x04 | 2 | 1 = with opacity, 0 = without |
| 0x06 | 2 | 1 = in zlib, 0 = plain |
| 0x08 | | pixels |

**R1**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `18 00` |
| 0x02 | 2 | `R1` |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 2 | not 0: with opacity |
| 0x0A | 2 | a flag, use not known |
| 0x0C | 2 | a flag, use not known |
| 0x0E | 2 | not known |
| 0x10 | 4 | packed length |
| 0x14 | 4 | unpacked length |
| 0x18 | | pixels in zlib |

In R0 and R1 a pixel is red, green, blue, or with opacity: opacity, red, green, blue. This is the other way round than in the plain kind.

## Open questions and notes

- A search of public code found only ports of this reader.
- GARbro does not say whether "Sweet Stuff" and "Violet Plan" are makers or games. Rave has a game called Sweet Stuff.

## Sources

- Date: no source
- [GARbro, `ImageRCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Rave/ImageRCG.cs)
