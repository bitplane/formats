---
id: ark-cmp
name: "Ark CMP picture"
also_known_as: ["CMP"]
kinds: ["raster"]
extensions: ["cmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Ark"]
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
needs: ["date", "samples", "original software"]
---

# Ark CMP picture

A picture with 15 bits per pixel from the visual novel maker Ark. It stores the differences between neighbouring pixels in Huffman codes.

## How to recognise it

There is no signature. Width and height come first, then a flag of 0 or 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [arkcmp2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/arkcmp2bmp.html) | turns it into BMP; an old program for the command line with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ark/ImageCMP.cs): header and unpacking
- [asmodean, arkcmp2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/arkcmp2bmp.html): the source comes with the program; same unpacking

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Tsuki no Mori, also in Japanese. The address of the maker's site was not found.

## Related formats

- [CMP](../c/cmp.md): another format with this ending

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 1 | a flag; see the notes |
| 5 | 4 | only if the flag is set, in GARbro's reading: width and height of the mask |
| | 128 | how often each of the 32 values occurs, 4 bytes each |
| | 4 | length of the packed data |
| | | packed data |

**Huffman tree.** Make a list of the values 0 to 31 with their counts, and add the values 32 to 254 with the count 0. Then repeat until one entry is left:

1. Take out the entry with the lowest count. If several are equal, take the last one in the list. It becomes the branch for the bit 1.
2. Take out another one in the same way. It becomes the branch for the bit 0.
3. Add both together as a new entry at the end of the list.

**Pixels.** The bits are read from the highest one of each byte. Each code gives a number from 0 to 31. Add it to the value before, modulo 32. The first value is added to 0. The values fill three planes one after another, without a new start: blue, green, red, with 5 bits for each pixel. The bottom row comes first.

## Open questions and notes

- The flag is read in two ways. GARbro takes it as the sign for a mask, with 4 more bytes for its size. asmodean's program calls it a flag for grey pictures and reads no extra bytes. Both agree on files where it is 0.
- asmodean writes that files with `_a` at the end of the name look like masks, but that the game doesn't load them, and that they may be damaged.
- The year is that of the oldest game named in the source of GARbro. asmodean's program is from 2007.

## Sources

- [GARbro, `ImageCMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Ark/ImageCMP.cs)
- [asmodean, arkcmp2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/arkcmp2bmp.html)
