---
id: az-system-cpb
name: "AZSystem CPB"
also_known_as: ["TYP1"]
kinds: ["raster"]
extensions: ["cpb"]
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

# AZSystem CPB

Pictures with 8, 24 or 32 bits a pixel from the visual novel engine AZSystem. Red, green, blue and transparency are packed as four separate zlib streams. Crass names "casper" as holder of the rights to the engine.

## How to recognise it

Starts with `CPB` and the byte 1A, or with `TYP1`. Both kinds end in `.cpb`. Crass also reads a kind with other header fields, which starts with `CPB` and a zero byte.

## Versions and variants

| Signature | Version | Order of the pieces in the file |
|---|---|---|
| `CPB` 1A | 0 | red, green, blue, transparency; also a kind with its own packing |
| `CPB` 1A | 1 | transparency, blue, green, red |
| `CPB` 00 | 1 | two older headers, read by Crass only |
| `TYP1` | none | transparency, blue, green, red |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |
| [cpb2png.py](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/AZ%20SYSTEM/%E3%83%86%E3%83%AC%E3%83%93%E3%81%AE%E6%B6%88%E3%81%88%E3%81%9F%E6%97%A5/cpb2png.py) | turns `TYP1` files into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCPB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AZSys/ImageCPB.cs): the two versions of `CPB`, with the unusual packing
- [GARbro, `ImageTYP1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AZSys/ImageTYP1.cs): `TYP1`
- [Crass, `AZSystem.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/AZSystem/AZSystem.cpp): four headers, and the check values
- [VisualNoveltools, `cpb.md`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/AZ%20SYSTEM/%E3%83%86%E3%83%AC%E3%83%93%E3%81%AE%E6%B6%88%E3%81%88%E3%81%9F%E6%97%A5/cpb.md): notes on `TYP1` in Chinese, from reading the game program

## Samples

None recorded yet.

## Original software

- [Triptych, trial version](https://archive.org/details/figumate), ALcot, March 2006, Windows, for adults. GARbro names it as a game with this engine. Not checked that it has this format.

## Related formats

None known.

## Technical specification

Little-endian throughout.

**`CPB` 1A**

| Offset | Size | Version 1 | Version 0 |
|---|---|---|---|
| 4 | 1 | kind | kind |
| 5 | 1 | bits a pixel | bits a pixel |
| 6 | 2 | 1 | 0 |
| 8 | 4 | largest packed size (Crass) | width and height, 2 bytes each |
| 12 | 4 | width and height, 2 bytes each | not known |
| 16 | 16 | packed sizes: transparency, green, red, blue | packed sizes: red, green, blue, transparency |
| 32 | | data | data |

This is GARbro's reading. In version 1 the data of the pieces follow in the order transparency, blue, green, red, so the sizes stand in another order than the data. In version 0 the data follow in the order of the sizes. Each piece is a check value of 4 bytes and then a zlib stream with one byte for each pixel. A size of 0 means that the piece is missing. The top row comes first.

Crass reads a version 1 that differs: byte 6 is 0 and byte 7 is the version, and the sizes stand in the order blue, green, transparency, red. The order of the data is the same.

**`CPB` 00** (Crass only): in both older headers the byte at 5 is the version, 1, the height is at 10, the largest packed size at 12, the four sizes at 16, and the data start at 32. In one, the width is at 6 and the bits a pixel at 8 (2 bytes each). In the other, the byte at 4 gives the bits a pixel and the width is at 7.

**`TYP1`**

| Offset | Size | Meaning |
|---|---|---|
| 4 | 1 | bits a pixel: 8, 24 or 32 |
| 5 | 1 | not 0 if there is a palette |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 4 | largest packed size |
| 14 | 16 | packed sizes: red, green, blue, transparency |
| 30 | | palette of 1,024 bytes if there is one (blue, green, red and an unused byte for each colour), then the data |

The pieces stand in the order transparency, blue, green, red. With 8 bits there is one piece. GARbro also knows files without the four sizes: if the size at 10, the palette and 14 bytes together make up the whole file, one stream follows right after them.

**Check value:** for `TYP1` it is the Adler-32 sum of the packed piece. For the older kinds Crass uses CRC-32.

**Packing of kind 3 in version 0:** each piece starts with a header of 20 bytes; the number at 4 is the size of the flags, the one at 8 the size of the copies, the one at 16 the unpacked size. Then come the flags, the copies and the plain data. Flags are read from the highest bit. 1 is a copy: 2 bytes, whose low 13 bits are the distance less 1 and whose high 3 bits are the length less 3. 0 is a byte with a number less 1, then that many plain bytes.

## Open questions and notes

- The files lie in archives that are scrambled. The program unscrambles while it reads, so a file cut out of an archive has to be unscrambled with the game's key first. The key and the way to get it are in the sources above.
- GARbro's source calls the check value of `TYP1` CRC-32, but the notes and Crass both have Adler-32.
- The notes say that the program also knows the signatures `TYP0` and `BM`. No reader for `TYP0` was found.

## Sources

- Date: no source
- [GARbro, `ImageCPB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AZSys/ImageCPB.cs)
- [GARbro, `ImageTYP1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AZSys/ImageTYP1.cs)
- [Crass, `AZSystem.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/AZSystem/AZSystem.cpp)
- [VisualNoveltools, `cpb.md`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/AZ%20SYSTEM/%E3%83%86%E3%83%AC%E3%83%93%E3%81%AE%E6%B6%88%E3%81%88%E3%81%9F%E6%97%A5/cpb.md)
