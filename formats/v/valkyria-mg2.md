---
id: valkyria-mg2
name: "Valkyria MG2 picture"
also_known_as: ["MICO CG"]
kinds: ["raster"]
extensions: ["mg2"]
mime_types: []
platforms: ["Windows"]
developers: ["Valkyria"]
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

# Valkyria MG2 picture

A scrambled PNG or JPEG picture, with a second one for the transparency, for the visual novel engine that GARbro calls Valkyria.

## How to recognise it

The file starts with `MICO`, then `CG0` and a digit from 0 to 3. In some files the header is scrambled as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; it tries five ways to unscramble a file until a PNG or JPEG appears |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMG2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Valkyria/ImageMG2.cs): the header and the five ways
- [GARbro, `ArcDAT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Valkyria/ArcDAT.cs): the coder with rotated numbers, which the archive index uses too

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the name Valkyria. A web search found no site of the maker; valkyria.jp belongs to a game series of Sega.

## Related formats

- [Valkyria MAL mask](../v/valkyria-mal.md): a mask with the same first four bytes
- [PNG](../p/png.md) and [JPEG](../j/jpeg.md): what is inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `MICO` |
| 0x04 | 4 | `CG0` and a digit |
| 0x08 | 4 | length of the picture |
| 0x0C | 4 | length of the transparency; 0 = none |
| 0x10 | | the picture, then the transparency |

Numbers have the low byte first. Both parts are PNG or JPEG files, scrambled in one of these ways. L is the length of the picture, also for the second part, unless noted. i is the place of a byte in its part, and all sums are cut to 8 bits.

1. The first fifth of the part is XORed with i.
2. The first 25 bytes are XORed with i plus the length of that part.
3. Every byte is XORed with (i ÷ 16) XOR (i + L ÷ 2) XOR ((L AND 1) + L ÷ 8).
4. Every byte is XORed with a running value. It starts as the sum of the second and the highest byte of L, and grows for each byte by the sum of the lowest and the third byte of L.
5. Starting at every byte in turn, the four bytes there are taken as one number. A constant is subtracted, the result is turned right by a few bits and XORed with L. Two pairs of constant and turn are used in turn. The pairs are in the source and may differ between games.

Pictures of ways 2 to 5 are stored upside down.

A scrambled header is undone with way 5 with another pair of constants, with way 4, or with both one after the other. The length of the file takes the place of L.

The transparency is shown as grey, with 255 for solid, when it has the same size as the picture.

## Open questions and notes

- The digit in the header doesn't tell which way was used, as far as GARbro shows: it tries them all.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageMG2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Valkyria/ImageMG2.cs)
- [GARbro, `ArcDAT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Valkyria/ArcDAT.cs)
