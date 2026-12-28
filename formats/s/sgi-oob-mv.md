---
id: sgi-oob-mv
name: "OOB MV film (Silicon Graphics)"
also_known_as: []
kinds: ["video"]
extensions: ["mv", "mov"]
mime_types: []
platforms: ["IRIX"]
developers: ["Silicon Graphics"]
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
needs: ["date", "samples", "original software"]
---

# OOB MV film (Silicon Graphics)

Films in blocks of 4 × 4 pixels with up to eight colours in a block. Each frame is complete in itself.

## How to recognise it

The file starts with the bytes 00 06 33 77. The better known movie format of the same maker starts with `MOVI`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/oobmv.rs`: a reader

## Samples

None recorded yet.

## Original software

No program that writes these films is known by name. Silicon Graphics' own discs at archive.org, such as [IRIX 6.5.16](https://archive.org/details/irix-6-5-16) and [Hot Mix 4](https://archive.org/details/sgi_Hot_Mix_4), show no list of files, so nothing could be checked.

## Related formats

- The movie format of the same maker with `MOVI` at the start is another one.

## Technical specification

Numbers have the high byte first, but the patterns have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x00063377 |
| 4 | 4 | number of frames |
| 8 | 4 | width, a multiple of 4 |
| 12 | 4 | height, a multiple of 4 |
| 16 | | frames |

**Frame:** size of what follows (4 bytes), width (2), height (2), a 0 (1), number n of colours (1), n × 3 bytes of palette (red, green, blue), then the blocks. If n is 0, the old palette stays.

**Blocks** go from left to right, and the bottom row of blocks comes first. A block starts with a byte a:

| a | Next | Meaning |
|---|---|---|
| 0x80–0xBF | 2 bytes g, r | the whole block has the colour red r, green g, blue (a & 0x3F) × 4 |
| 0xC0–0xFF | | the whole block is grey, (a & 0x3F) × 4 |
| 0x00–0x7F | byte b | see the next table |

| b | Next | Meaning |
|---|---|---|
| b − 0x80 = a | | the whole block has the colour a of the palette |
| other, from 0x80 on | pattern | two colours: a and b − 0x80 |
| below 0x80 | 6 colours, pattern | eight colours: a, b and the six |

The pattern has 2 bytes, low byte first. It starts at the bottom left with the lowest bit, goes to the right and then up. With two colours, 0 is the first and 1 the second.

With eight colours each quarter of 2 × 2 pixels has two of them, again 0 for the first and 1 for the second: the bottom left quarter the colours 0 and 1, the bottom right 2 and 3, the top left 4 and 5, the top right 6 and 7.

## Open questions and notes

- The tool shows 10 frames in a second.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
