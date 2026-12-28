---
id: agat-fil-picture
name: "Agat FIL picture"
also_known_as: []
kinds: ["raster", "text or character art"]
extensions: ["fil"]
mime_types: []
platforms: ["Agat"]
developers: []
first_released: ">=1983"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Agat FIL picture

A picture of the Soviet home computer Agat, as a file on a PC. FIL is a wrapper for any file of the Agat: the name, the type and the contents. A picture inside is a copy of the video memory; many have a block with the screen mode and the colours in their last, unused bytes.

## How to recognise it

The length is 40 + 256 × n bytes. A picture has the type 4 (a binary file, letter Б) at offset 39. If the block is there, it has the bytes `D6 D2` 4 bytes after the start of the last sector (hexadecimal).

## Versions and variants

| Mode byte | Screen | Source |
|---|---|---|
| `10` | 256 × 256, 2 colours | [FIL and its pictures](http://agatcomp.ru/agat/PCutils/FileType/EXIF.shtml) |
| `40` | 64 × 64, 16 colours | as above |
| `50` | 128 × 128, 16 colours | as above |
| `60` | 256 × 256, 4 colours | as above |
| `70` | 512 × 256, 2 colours | as above |
| `80` | 128 × 256, 16 colours | as above |
| `90`, `9A` | 280 × 192, as on the Apple II | as above |
| `21`, `31`, `41` | text with 32 or 64 characters in a line | as above |
| `A1`, `C1` | text with a background | as above |
| `AA`, `BA` | Apple text with 40 or 80 characters in a line | as above |
| `CA`, `DA` | Apple low resolution, 40 × 48 or 80 × 48 | as above |
| `EA`, `FA` | Apple double resolution, 140 × 192 or 560 × 192 | as above |
| low half `D` | GigaScreen, two pictures shown in turn | as above |

## What opens it

| Program | What it does |
|---|---|
| [Fil Converter](http://agatcomp.ru/agat/PCutils/filConverter.shtml) | reads and writes the pictures; its [source](https://github.com/snake-scaly/filconv) is open |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FIL](http://agatcomp.ru/agat/PCutils/FileType/FIL.shtml) (Russian): the wrapper
- [The block with the screen mode](http://agatcomp.ru/agat/PCutils/FileType/EXIF.shtml) (Russian): modes, colours and places
- [Fil Converter: `ImageMeta.cs`](https://github.com/snake-scaly/filconv/blob/a42f1758ce4b7482a722783d129a576db2dbcd1f/FilLib/ImageMeta.cs) and [the folder `ImageLib/Agat`](https://github.com/snake-scaly/filconv/tree/a42f1758ce4b7482a722783d129a576db2dbcd1f/ImageLib/Agat): a reader and writer

## Samples

No FIL files were found. Three disks with pictures of 256 × 256 dots from 1993 are in [`USNZXGR.rar`](http://agatcomp.ru/agat/Software/Graphic/UsnZxGr/USNZXGR.rar) (876,336 bytes), as disk images; their [page](http://agatcomp.ru/agat/Software/Graphic/UsnZxGr.shtml) (Russian) describes them.

## Original software

FIL files are made on a PC, by [Fil Converter](https://github.com/snake-scaly/filconv/tree/a42f1758ce4b7482a722783d129a576db2dbcd1f), source, for Windows. The pictures inside come from drawing programs of the Agat, which stand on [a page of agatcomp.ru](http://agatcomp.ru/agat/Software/Graphic.shtml) (Russian) as archives with disk images:

- [MouseGraf](http://agatcomp.ru/agat/Software/Graphic/MouseGraf.shtml), 1991 to 1994: [`MOUSEGRAF.rar`](http://agatcomp.ru/agat/Software/Graphic/MouseGraf/MOUSEGRAF.rar) (931,497 bytes)
- [Markis](http://agatcomp.ru/agat/Software/Graphic/Markis.shtml): [`MARKIS.rar`](http://agatcomp.ru/agat/Software/Graphic/Markis/MARKIS.rar) (251,404 bytes)

## Related formats

- [Apple II lo-res / hi-res screen dump](../a/apple-ii-lo-res-hi-res-screen-dump.md): the same layout in the Apple modes

## Technical specification

Numbers are low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 30 | name in the character code of the Agat |
| 30 | 9 | bytes from the disk's list of sectors; used for files of type К, else zero |
| 39 | 1 | type; the top bit means locked |
| 40 | 2 | load address |
| 42 | 2 | length of the picture data |
| 44 | | the video memory |

The contents fill whole sectors of 256 bytes, so a picture leaves 252 bytes free at the end.

**Block in the last sector**, offsets in hexadecimal from the start of that sector:

| Offset | Meaning |
|---|---|
| 04 | `D6 D2` |
| 06 | screen mode, see above |
| 07 | high half: the colours; low half: a second set of colours |
| 08 to 0F | red parts of 16 own colours, 4 bits each, two in a byte |
| 18 to 1F | green parts |
| 28 to 2F | blue parts |
| 30 to 3D | name of the character set |
| 3F | high half: kind of the character set (7 Agat-7, 8 Agat-7 extended, 9 Agat-9, F the one named at 30) |
| 40 to FF | a comment of 12 lines of 16 characters |

The colours at 07: 0 to 3 are the four built-in sets, 8 to B the same in grey, E a set that changes down the screen, F the own colours.

**Pixels.** The highest bits are the left pixel; nothing is packed.

- 64 × 64 and 128 × 128 (4 bits) and 256 × 256 with 2 colours (1 bit): lines from the top to the bottom.
- 256 × 256 with 4 colours (2 bits), 512 × 256 (1 bit) and 128 × 256 (4 bits): the first half of the data has the even lines, the second half the odd lines.

In a colour number bit 0 is red, bit 1 green, bit 2 blue and bit 3 bright. The built-in sets are:

| Set | 4 colours | 2 colours |
|---|---|---|
| 0 | 0, 1, 2, 4 | 0, 15 |
| 1 | 15, 1, 2, 4 | 15, 0 |
| 2 | 0, 0, 2, 4 | 0, 2 |
| 3 | 0, 1, 0, 4 | 2, 0 |

## Open questions and notes

- Fil Converter keeps the name of the character set in 8 bytes at 10, the description in 14 bytes at 30.
- Some old pictures lack the last 4 bytes, says the description.
- The Apple modes have the layout of the Apple II; it was not compared here.

## Sources

- Date: [Wikipedia: Agat](https://en.wikipedia.org/wiki/Agat_%28computer%29)
- [FIL](http://agatcomp.ru/agat/PCutils/FileType/FIL.shtml)
- [The block with the screen mode](http://agatcomp.ru/agat/PCutils/FileType/EXIF.shtml)
- [Fil Converter: `ImageMeta.cs`](https://github.com/snake-scaly/filconv/blob/a42f1758ce4b7482a722783d129a576db2dbcd1f/FilLib/ImageMeta.cs)
- [the folder `ImageLib/Agat`](https://github.com/snake-scaly/filconv/tree/a42f1758ce4b7482a722783d129a576db2dbcd1f/ImageLib/Agat)
