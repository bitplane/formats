---
id: uncanny-cii
name: "Uncanny CII picture"
also_known_as: ["CII"]
kinds: ["raster"]
extensions: ["cii"]
mime_types: []
platforms: ["Windows"]
developers: ["Uncanny"]
first_released: "<=2000"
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

# Uncanny CII picture

A picture with 24, 8 or 4 bits per pixel from Windows visual novels of the maker Uncanny. Pictures with 24 bits store the colour once for four pixels.

## How to recognise it

There is no signature. The first 2 bytes are 5, 3 or 2. With 3 and 2 the highest bit can be set too.

## Versions and variants

| First 2 bytes (hex, as a number) | Pixels |
|---|---|
| 0005 | 24 bits, colour stored for blocks of 2 × 2 |
| 0003 or 8003 | 8 bits, plain or packed |
| 0002 or 8002 | 4 bits, plain or packed |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCII.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Uncanny/ImageCII.cs): the whole format, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the maker Uncanny. A web search found no site of the maker.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | kind |
| 0x02 | 2 | width |
| 0x04 | 2 | height |
| 0x06 | 2 | only with 8 and 4 bits: number of colours |
| 0x08 | 4 each | the colours: blue, green, red, one unused byte |

After that come the pixels. With 24 bits they start at offset 6.

**8 and 4 bits.** The top row comes first, without padding. With 4 bits the upper half of a byte is the left pixel. The number of stored rows is rounded up to an even number. In a packed picture a byte n starts each piece. If n is 80 hex or more, the next byte is repeated (n − 80 hex) + 1 times. Otherwise n + 1 plain bytes follow.

**24 bits.** The picture is a row of blocks with 2 × 2 pixels, from left to right and from top to bottom. A block has 6 bytes: two colour values c1 and c2 with sign, then the brightness y of the top left, top right, bottom left and bottom right pixel. For each pixel:

- red = y + (18651 × c1 + 10638 × c2) / 16384
- green = y + (−5312 × c1 − 11083 × c2) / 16384
- blue = y + (29145 × c2 − 21601 × c1) / 16384

The divisions are rounded down. Results below 0 become 0, above 255 they become 255.

## Open questions and notes

- With 24 bits, GARbro reads only whole blocks. So the last column or row is missing if the width or height is odd. How the file stores it isn't known.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageCII.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Uncanny/ImageCII.cs)
