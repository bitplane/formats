---
id: mohawk-bitmap
name: "Mohawk bitmap (tBMP, BMAP, WDIB)"
also_known_as: ["tBMP", "tBMH", "BMAP", "WDIB"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["mhk", "dat"]
mime_types: []
platforms: ["Microsoft Windows", "Classic Mac OS", "MS-DOS"]
developers: ["Broderbund"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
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

# Mohawk bitmap (tBMP, BMAP, WDIB)

The pictures in games built on Broderbund's Mohawk engine: Riven, Myst, Living Books, Zoombinis and the later Carmen Sandiego games. They are kept as `tBMP` entries of a Mohawk archive. The older Living Books have a shorter header, and Myst wraps Windows bitmaps.

## How to recognise it

A `tBMP` has no signature. The type is known from the archive, which starts with `MHWK`. Its 8-byte header is big-endian: width, height, bytes per row and format.

## Versions and variants

| Type | Games | Layout |
|---|---|---|
| `tBMP` | Riven, later Living Books, Carmen Sandiego | header of 8 bytes, often packed |
| `tBMH` | Zoombinis, Carmen Sandiego's Great Chase Through Time | several `tBMP` pictures in one |
| `BMAP` | first Living Books | header of 12 bytes |
| `WDIB` | Myst | a [BMP](../b/bmp.md) file, mostly packed |
| `PICT` | Myst: Masterpiece Edition | a [PICT](../p/pict.md) file, or the same as `WDIB` |
| no name | Carmen Sandiego for MS-DOS | as in [Prince of Persia pictures (DAT)](../p/prince-of-persia-graphics.md) |

## What opens it

| Program | What it does |
|---|---|
| [php-mohawk](https://github.com/MidnightLightning/php-mohawk) | turns the 8-bit pictures of Riven and the `WDIB` of Myst into PNG, and a BMP into a `WDIB` |
| [ScummVM](https://www.scummvm.org/) | shows all kinds in the games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mohawk Bitmaps](https://web.archive.org/web/2023/https://insidethelink.ortiche.net/wiki/index.php/Mohawk_Bitmaps), archived page of the wiki "A look inside The Link": the header and the packing of Riven, command by command
- [Riven tBMP resources](https://web.archive.org/web/2023/https://insidethelink.ortiche.net/wiki/index.php/Riven_tBMP_resources), from the same wiki
- ScummVM: [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mohawk/bitmap.cpp), [`bitmap.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mohawk/bitmap.h) and [`myst_graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mohawk/myst_graphics.cpp)
- php-mohawk: [`parse_tBMP.php`](https://github.com/MidnightLightning/php-mohawk/blob/854282d6dd13d0d423721eb8699aa6a162fa5211/parse_tBMP.php) and [`parse_wdib.php`](https://github.com/MidnightLightning/php-mohawk/blob/854282d6dd13d0d423721eb8699aa6a162fa5211/parse_wdib.php)

## Samples

None recorded yet.

## Original software

Riven, Myst, the Living Books, Zoombinis and the Carmen Sandiego games.

## Related formats

- [Prince of Persia pictures (DAT)](../p/prince-of-persia-graphics.md)

## Technical specification

Numbers are big-endian unless noted.

### Header of a `tBMP`

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | bytes per row |
| 6 | 2 | format |

The wiki uses only the low 10 bits of the first three. ScummVM uses the low 14.

| Bits of the format | Meaning |
|---|---|
| 0–2 | bits per pixel: 0 = 1, 1 = 4, 2 = 8, 3 = 16, 4 = 24. ScummVM reads only 8 and 24 |
| 3 | a palette follows. It isn't set in Riven, though its 8-bit pictures have one |
| 4–7 | row packing: 0 none, 1 run-length, 2 the run-length of Windows, 3 another run-length |
| 8–11 | packing of the whole: 0 none, 1 LZ, 2 a second LZ, 4 Riven, 15 "XDec" |
| 12 | 16-bit pixels in Intel order, or 24-bit pixels in Macintosh form |

### Palette

A 16-bit size with these 4 bytes counted, one byte for the bits per colour (24), one byte for the number of colours minus one (255), then blue, green and red for each colour. In pixels of 24 bits the order is also blue, green, red.

### LZ

A 32-bit unpacked size, a 32-bit packed size and a 16-bit size of the ring, always 1,024. The data is as in [Prince of Persia pictures (DAT)](../p/prince-of-persia-graphics.md).

### Run-length by rows

Each row has a 16-bit number of bytes. Then for each command byte the low 7 bits plus one are a number of pixels. If the top bit is set, the next byte is repeated. Otherwise plain pixels follow.

### Packing of Riven

4 bytes that aren't explained, then commands that work on pairs of pixels:

| Command (hex) | Meaning |
|---|---|
| 00 | end |
| 01–3F | this many plain pairs |
| 40–7F | repeat the last pair, low 6 bits times |
| 80–BF | repeat the last two pairs, low 6 bits times |
| C0–FF | low 6 bits = number of small commands that follow |

Most small commands make one pair. In the table *m* is the low half of the command, "last" is the pair before, and *p* is the next byte.

| Small command (hex) | First pixel | Second pixel |
|---|---|---|
| 01–0F | both copied from *m* pairs back | |
| 10 | last | *p* |
| 11–1F | last | the pixel *m* back |
| 20–2F, 30–3F | last | last plus *m*, last minus *m* |
| 40 | *p* | last |
| 41–4F | the pixel *m* back | last |
| 50 | *p* | next byte |
| 51–57 | the pixel back by the low 3 bits | *p* |
| 59–5F | *p* | the pixel back by the low 3 bits |
| 60–6F, 70–7F | *p* | last plus *m*, last minus *m* |
| 80–8F, C0–CF | last plus *m*, last minus *m* | last |
| 90–9F, D0–DF | last plus *m*, last minus *m* | *p* |
| A0, B0, E0, F0 or FF | last plus or minus the high half of the next byte | last plus or minus its low half |

The signs in the last line are: A0 plus, plus; B0 plus, minus; E0 minus, plus; F0 and FF minus, minus.

The other small commands copy a longer piece. The low 2 bits and the next byte are the distance back in pixels:

| Small command (hex) | Pixels copied | Then |
|---|---|---|
| A4–A7 | 3 | a plain pixel |
| A8–AB | 4 | |
| AC–AF | 5 | a plain pixel |
| B4–B7 | 6 | |
| B8–BB | 7 | a plain pixel |
| BC–BF | 8 | |
| E4–E7 | 9 | a plain pixel |
| E8–EB | 10 | |
| EC–EF | 11 | a plain pixel |
| F4–F7 | 12 | |
| F8–FB | 13 | a plain pixel |
| FC | see below | |

After FC two bytes follow. The low 2 bits of the first and the whole second are the distance. The top 5 bits of the first plus one are a number of pairs to copy. One more pixel is copied, and then a last one: copied too if bit 2 of the first byte is set, else a plain pixel.

### Pictures without a name (Carmen Sandiego for MS-DOS)

The header and the packings are those of [Prince of Persia pictures (DAT)](../p/prince-of-persia-graphics.md), but 4 bits per pixel are stored in another way. Each row has four planes, one after another, width ÷ 8 bytes each. The first plane is the lowest bit of the colour, and the high bit of a byte is the left pixel. ScummVM reads only packings 0 and 3 here, and refuses files with the top bit of the format byte set.

### Several pictures in one (`tBMH`)

The width in the header is the number of pictures. After the header each has a 32-bit place, counted from the start of the header. Each is a whole `tBMP`.

### `BMAP`

Six 16-bit numbers in the byte order of the computer: format, bytes per row, width, height, x and y. Bits 4 to 7 of the format are the packing of the whole and bits 8 to 11 that of the rows, the other way round than above. With LZ (20 hex) the unpacked and the packed size follow in 32 bits each, then the 16-bit numbers 10 and 6. With run-length rows (100 hex) the sizes of the rows are little-endian only in Windows files without LZ. 8 bits per pixel, no palette.

Game Extractor has a reader for Green Eggs and Ham (switched off in its source) that takes the six numbers as big-endian and always expects run-length rows. Each row starts with its size in 16 bits. Then come control bytes: the low 7 bits plus 1 are the length. With the top bit set, the next byte is repeated that often; otherwise that many bytes follow.

### `WDIB`

A little-endian 32-bit unpacked size, then a BMP file packed with the LZ above. With a size of 0 the BMP file is plain.

## Open questions and notes

- The wiki says that all pictures of Riven have 8 bits per pixel but one, number 24 in `b2_Data.mhk`.
- php-mohawk reads only pictures with the packing of Riven and no row packing.
- The site of the wiki is gone. The Internet Archive has it.

## Sources

- Date: <https://en.wikipedia.org/wiki/Living_Books> (first title in 1992)
- <https://en.wikipedia.org/wiki/Riven>
- [Mohawk Bitmaps](https://web.archive.org/web/2023/https://insidethelink.ortiche.net/wiki/index.php/Mohawk_Bitmaps)
- [Riven tBMP resources](https://web.archive.org/web/2023/https://insidethelink.ortiche.net/wiki/index.php/Riven_tBMP_resources)
- [`bitmap.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mohawk/bitmap.cpp)
- [Game Extractor: `Viewer_MHK_MHWK_BMP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MHK_MHWK_BMP.java)
- [`bitmap.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mohawk/bitmap.h)
- [`myst_graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/mohawk/myst_graphics.cpp)
- [`parse_tBMP.php`](https://github.com/MidnightLightning/php-mohawk/blob/854282d6dd13d0d423721eb8699aa6a162fa5211/parse_tBMP.php)
- [`parse_wdib.php`](https://github.com/MidnightLightning/php-mohawk/blob/854282d6dd13d0d423721eb8699aa6a162fa5211/parse_wdib.php)
