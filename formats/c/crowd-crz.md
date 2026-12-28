---
id: crowd-crz
name: "Crowd CRZ picture"
also_known_as: ["CRZ"]
kinds: ["raster"]
extensions: ["crz"]
mime_types: []
platforms: ["Windows"]
developers: ["Crowd"]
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

# Crowd CRZ picture

Pictures with 15-bit colour from Windows visual novels by the Japanese maker Crowd. The file is packed with Microsoft's old `COMPRESS` format, and the header inside is scrambled.

## How to recognise it

Starts with `SZDD`, as every file packed that way. The unpacked data start with a short name that ends in a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture, for the games whose key it knows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCRZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageCRZ.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

- [X-Change](https://archive.org/details/Nova_XChange-Alt_USA), the American edition of a game by Crowd, for Windows
- [X-Change 1 and 2](https://archive.org/details/Nova_X-Change1-2Set_USA), the American set on DVD
- [Brave Soul](https://archive.org/details/brave-soul), Crowd, 2001, in a later edition of 2002. Changed copy: its description says that it was patched to run on later versions of Windows and without installation; no unchanged copy was found

None of them was opened for this page, so whether they hold pictures of this kind is not known. [GARbro's list](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) names X-Change and X-Change 2 for the archives of this maker.

## Related formats

- [Crowd CWD and CWL picture](../c/crowd-cwd.md): another 15-bit format of the maker
- [Crowd ZBM picture](../c/crowd-zbm.md): packed in the same way

## Technical specification

The packed data start at 14. Unpacked:

| Part | Size | Meaning |
|---|---|---|
| name | | a text that ends in 0; it says which key belongs to the file |
| seed | 16 | bytes for the scrambling |
| header | 36 | scrambled; see below |
| | | more header bytes, meaning not known |
| pixels | | 2 bytes a pixel, top row first |

Each header byte is XORed with the byte of the key at the same place and with a byte of the seed, which repeats after 16 bytes. Afterwards the 32-bit little-endian numbers in it are:

| Offset | Meaning |
|---|---|
| 0x04 | width |
| 0x10 | height |
| 0x18 | the pixels start 0x24 bytes after the header start plus this number |

Other fields aren't known. The key has 36 bytes. It is made from a secret text of the game with a short calculation; GARbro has both the calculation and the keys of the games it knows. A pixel has, from the top, one unused bit and 5 bits each for red, green and blue.

LZSS uses a window of 4,096 bytes, filled with spaces (20 hex), with writing started at 0xFF0. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageCRZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageCRZ.cs)
