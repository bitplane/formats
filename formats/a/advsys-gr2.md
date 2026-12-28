---
id: advsys-gr2
name: "AdvSys GR2"
also_known_as: ["GR2_", "Pola"]
kinds: ["raster"]
extensions: ["gr2"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# AdvSys GR2

A true-colour picture for visual novels that run on the AdvSys engine. It can be stored plain, or packed inside a wrapper called Pola.

## How to recognise it

A plain file starts with `GR2_` (`47 52 32 5F`). A packed one starts with `*Pola*`. The extension is `.gr2`.

## Versions and variants

| Variant | First bytes | What differs |
|---|---|---|
| Plain | `GR2_` | header and pixels as they are |
| Pola, older | `*Pola*`, without two spaces after it | packed data starts at 13; the unpacked size is not stored in a place the reader uses |
| Pola, newer | `*Pola*` and two spaces | unpacked size at 8, packed data starts at 20 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | reads plain and packed files; does not write them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [GARbro's source](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AdvSys/ImageGR2.cs) is used here. One search found no other description or reader.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the engine and for the games that GARbro names.

## Related formats

- [Mad Studio](../m/mad-studio.md): also uses `.gr2`, not the same format

## Technical specification

All numbers are little-endian.

### Plain file

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GR2_` |
| 4 | 2 | width in pixels |
| 6 | 2 | height in pixels |
| 8 | 4 | not used by the reader, meaning not known |
| 12 | 2 | bytes per pixel: 2, 3 or 4 |
| 14 | 2 | not used by the reader, meaning not known |
| 16 | | pixels |

Rows are padded to a multiple of 4 bytes, and the reader takes the first row as the top one. With 4 bytes a pixel is blue, green, red, alpha. With 3 it is blue, green, red. With 2 it is a 16-bit number with 5 bits each for red, green and blue, blue lowest. There is no palette.

### Pola wrapper

The packed data unpacks to a whole plain file, header included. In the newer variant the unpacked size is a 4-byte number at 8. For the older one the reader unpacks the first 64 bytes, takes the width, height and depth from the header found there, and works out the size as 16 + row length × height.

The packing copies from data already unpacked. Flag bits come from 16-bit words, lowest bit first. The first word stands at the start of the packed data, and the next one is read as soon as the 16 bits of the last are used up. The other bytes stand between those words, in the order they are needed.

- Bit 1: copy one byte from the file.
- Bits 0, 0: copy two bytes from earlier output. The next byte B gives the distance as 256 − B. Then one more bit: 0 leaves it so, 1 adds 256, and three further bits follow, which add 1024, 512 and 256 when they are 0. When B is `FF` and that first bit is 0, one more bit is read instead: 0 ends the data, 1 does nothing.
- Bits 0, 1: a longer copy. The next byte B again gives 256 − B, and a chain of up to eight bits adds to it:
  1. The first bit, if 0, sets an extra distance E of 256; otherwise E is 0.
  2. The second bit, if 1, ends the chain. If 0, it adds 512, and the third bit, if 1, ends the chain.
  3. Each further step doubles E, reads a bit that adds 256 to E when it is 0, and adds 512, then 1024, then 2048 to the distance. After the first two of these steps a bit of 1 ends the chain.

  The distance is the sum plus E. The length follows as bits:

| Bits | Length |
|---|---|
| `1` | 3 |
| `01` | 4 |
| `001` | 5 |
| `0001` | 6 |
| `000010`, `000011` | 7, 8 |
| `000000` and three bits | 9 to 16, highest bit first |
| `000001` and a byte | the byte + 17 |

A copy may overlap the place it writes to.

## Open questions and notes

- What the header bytes at 8 and 14 hold is not known.
- The maker of the engine and the games that use it are not named in the source.

## Sources

- Date: no source
- [GARbro: `ImageGR2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AdvSys/ImageGR2.cs), dated 21 July 2015
