---
id: prince-of-persia-graphics
name: "Prince of Persia pictures (DAT)"
also_known_as: ["DAT", "SHAP", "SHPL"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["dat"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Broderbund"]
first_released: "<=1990"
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

# Prince of Persia pictures (DAT)

Pictures, palettes and fonts in the DAT files of Prince of Persia and Prince of Persia 2 for MS-DOS. A picture has a header of 6 bytes and 1, 4 or 8 bits per pixel. The data is plain, run-length packed, or packed with a small LZ method that Broderbund also used in other games. Levels and sounds are in the same files.

## How to recognise it

A DAT file starts with a 32-bit place and a 16-bit size of its index. In the first game the two add up to the size of the file, and the size of the index is 8 times the number of entries plus 2. The index doesn't say what an entry holds. In the second game it has groups with names written backwards, such as `PAHS` for shapes.

## Versions and variants

| Game | Index | Pictures |
|---|---|---|
| Prince of Persia | one list | 1 and 4 bits per pixel |
| Prince of Persia 2 | groups, each with a list | also 8 bits per pixel, packed in two steps |

## What opens it

| Program | What it does |
|---|---|
| [Princed Resources (PR)](https://github.com/NagyD/PR) | takes pictures and palettes out as BMP and PAL and puts them back, for both games |
| [SDLPoP](https://github.com/NagyD/SDLPoP) | shows them in the first game; it can also load PNG files in their place |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The Princed team, [Prince of Persia specifications of file formats](https://sdfg.com.ar/git/r/fp-git.git/b/master/t/FP/doc/f=FormatSpecifications.html): both kinds of DAT file, the pictures and palettes of the first game
- SDLPoP: [`seg009.c`](https://github.com/NagyD/SDLPoP/blob/aa2a17b55aaa89d52fa8ad8bf632fc2cc41ed818/src/seg009.c) and [`types.h`](https://github.com/NagyD/SDLPoP/blob/aa2a17b55aaa89d52fa8ad8bf632fc2cc41ed818/src/types.h), with the font
- PR: [`image256.c`](https://github.com/NagyD/PR/blob/0dbc140f5408be25cfb94e72cc743a09fd53eec8/src/lib/object/image/image256.c) for pictures of 8 bits, [`lzg_uncompress.c`](https://github.com/NagyD/PR/blob/0dbc140f5408be25cfb94e72cc743a09fd53eec8/src/lib/compression/lzg_uncompress.c), [`rle_uncompress.c`](https://github.com/NagyD/PR/blob/0dbc140f5408be25cfb94e72cc743a09fd53eec8/src/lib/compression/rle_uncompress.c) and [`rlec_uncompress.c`](https://github.com/NagyD/PR/blob/0dbc140f5408be25cfb94e72cc743a09fd53eec8/src/lib/compression/rlec_uncompress.c)
- PoPoT, [documentation](https://www.popot.org/documentation.php) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

Prince of Persia and Prince of Persia 2: The Shadow and the Flame, for MS-DOS.

## Related formats

- [Mohawk bitmap (tBMP, BMAP, WDIB)](../m/mohawk-bitmap.md), for the same pictures in the Carmen Sandiego games and the same LZ method in later ones

## Technical specification

All numbers are little-endian unless noted.

### DAT file

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the index |
| 4 | 2 | size of the index |

First game: the index has a 16-bit number of entries, then for each a 16-bit number of the entry, a 32-bit place and a 16-bit size.

Second game: the index has a 16-bit number of groups, then for each a name of 4 letters in reverse order and a 16-bit place, counted from the start of the index. There the group has a 16-bit number of entries, and each entry has 11 bytes: the same 8 as above and 3 bytes of flags.

At the place of each entry is one more byte in front of the data, which the size doesn't count. It is chosen so that the sum of all bytes ends in FF hex.

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height |
| 2 | 2 | width |
| 4 | 1 | 0; PR also takes 1 |
| 5 | 1 | bits 4 to 6: bits per pixel minus one; bits 0 to 3: packing |
| 6 | | data |

| Packing | Method |
|---|---|
| 0 | plain |
| 1 | run-length, by rows |
| 2 | run-length, by columns |
| 3 | LZ, by rows |
| 4 | LZ, by columns |

Unpacked, the rows are filled up to whole bytes and the left pixel is in the highest bits. In packing 2 and 4 the bytes go down the first column of bytes, then down the next.

**Run-length:** a byte from 0 to 127 is followed by that many plain bytes plus one. A negative byte −*n* repeats the next byte *n* times.

**LZ:** a byte of flags, lowest bit first, for 8 steps. A 1 is a plain byte. A 0 is a big-endian 16-bit number: the top 6 bits plus 3 are the length, and the low 10 bits are a place in a ring of 1,024 bytes. The ring starts with zeros, and the first byte is written at place 958.

**Pictures of 8 bits (second game):** the data is made of parts. Each has its unpacked size in 16 bits and LZ data as above. Unpacked, it has a 16-bit size for each row and the packed row: a byte below 128 is followed by that many plain bytes plus one; a byte from 128 repeats the next byte, its low 7 bits plus one times.

### Palette of the first game, 100 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of pictures that follow with the next numbers |
| 1 | 2 | which rows of the VGA palette to use |
| 3 | 1 | number of colours |
| 4 | 48 | 16 colours, red, green and blue, 6 bits each |
| 52 | 16 | pattern of 2×2 CGA colours for each colour, 2 bits each |
| 68 | 32 | pattern of 2×2 EGA colours for each colour, 4 bits each |

Colour 0 is clear. In the second game a palette may be only a list of colours, 3 bytes each, of any length.

### Font

The first and the last character in one byte each, then 16-bit numbers: height above and below the base line, space between lines and between letters. Then comes a 16-bit place for each letter, and the letters are pictures as above.

## Open questions and notes

- The specification calls the first 4 bytes of a palette unknown. Their meaning here is from SDLPoP.
- The specification says that a negative run byte repeats as often as its inverted bits say, which is one less than in SDLPoP and PR.
- The game was made for the Apple II first. That version isn't covered here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Prince_of_Persia_%281989_video_game%29> (MS-DOS version in April 1990)
- [Prince of Persia specifications of file formats](https://sdfg.com.ar/git/r/fp-git.git/b/master/t/FP/doc/f=FormatSpecifications.html)
- [`seg009.c`](https://github.com/NagyD/SDLPoP/blob/aa2a17b55aaa89d52fa8ad8bf632fc2cc41ed818/src/seg009.c)
- [`types.h`](https://github.com/NagyD/SDLPoP/blob/aa2a17b55aaa89d52fa8ad8bf632fc2cc41ed818/src/types.h)
- [`image256.c`](https://github.com/NagyD/PR/blob/0dbc140f5408be25cfb94e72cc743a09fd53eec8/src/lib/object/image/image256.c)
- [`lzg_uncompress.c`](https://github.com/NagyD/PR/blob/0dbc140f5408be25cfb94e72cc743a09fd53eec8/src/lib/compression/lzg_uncompress.c)
- [`rle_uncompress.c`](https://github.com/NagyD/PR/blob/0dbc140f5408be25cfb94e72cc743a09fd53eec8/src/lib/compression/rle_uncompress.c)
- [`rlec_uncompress.c`](https://github.com/NagyD/PR/blob/0dbc140f5408be25cfb94e72cc743a09fd53eec8/src/lib/compression/rlec_uncompress.c)
- [documentation](https://www.popot.org/documentation.php)
