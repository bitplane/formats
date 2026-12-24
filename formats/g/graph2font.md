---
id: graph2font
name: "Graph2Font"
also_known_as: []
kinds: ["raster"]
extensions: ["g2f", "mch"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Graph2Font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graph2Font"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Graph2Font

Graph2Font is a Windows program that makes pictures for the Atari 8-bit computers. The pictures are built from characters, with sprites and colour changes on top.

## How to recognise it

`.g2f` files begin with ASCII "`G2FZLIB`".

Names other tools give it: `Graph2Font bitmap`.

## Versions and variants

| Extension | Kind | Source |
|---|---|---|
| `.g2f` | packed with zlib | TrID |
| `.mch` | plain, 32, 40 or 48 characters wide | RECOIL |
| `.vsc` | text file with the names of `.g2f` files, one per line, to be shown one below the other | RECOIL |

The program also writes the parts of a picture as separate files (manual). The pictures are 30 rows of 32, 40 or 48 characters, which gives the three sizes:

| Extension | Content | Bytes |
|---|---|---|
| `.fnt` | character sets | 1,024 for each |
| `.scr` | the characters on the screen | 960, 1,200 or 1,440 |
| `.tab` | which character set each row uses | 30 |
| `.all` | these files in one; the program can't load it again | |
| `.col` | colours for each line of the screen | 5 × 256 |
| `.pmg` | sprites | |
| `.mic` | the screen as plain pixels, with four colours at the end | 7,680, 9,600 or 11,520 |
| `.dat` | the same in other sizes | up to 48 × 240 |
| `.inv` | which characters are inverted: values from 128 up | 960, 1,200 or 1,440 |

Many of them can have the 6-byte header of an Atari program file in front.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: `.mch`, `.g2f` and `.vsc`; some modes are not supported; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graph2Font manual](https://g2f.atari8.info/instrukcja_eng.html) in English, by the makers of the program: all files that it reads and writes, with their sizes; it doesn't describe the inside of `.g2f`
- [Graph2Font website](http://g2f.atari8.info/)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20298), `DecodeMch`, `DecodeG2fFrame`, `DecodeG2fUnpacked` and `DecodeVsc`: a reader

## Samples

- [dexvert samples: graph2Font](https://sembiance.com/fileFormatSamples/image/graph2Font/)

## Original software

- [Graph2Font 4.0](http://g2f.atari8.info/), Windows, free

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The picture always has 240 lines, or 30 rows of characters.

**`.mch`.** There is no signature. The size tells the number of columns:

| Columns | Without sprites | With sprites |
|---|---|---|
| 32 | 9,840 | 28,673 |
| 40 | 12,000 | 30,833 |
| 48 | 14,160 | 32,993 |

The parts follow one another:

| Size | Content |
|---|---|
| columns × 30 × 9 | the characters, row by row: one byte with settings and 8 with the shape |
| 5 × 240 | colours: the background for all lines, then the four other colours |

With sprites these parts come after the five colours:

| Size | Content |
|---|---|
| 4 × 240 | colours of the four players (large sprites) |
| 4 × 240 | their positions |
| 4 × 240 | positions of the four missiles (small sprites) |
| 240, 240 | sizes of the players and of the missiles |
| 240 | which sprites are in front |
| 5 × 256 | shapes of the sprites |
| 240 × 58 | program steps that change colours within a line, 29 for each line |
| 33 | unknown |

In the first byte of a character, bit 7 inverts it. If any character of the picture has bit 6 set, bit 6 inverts the lower four lines and bit 7 only the upper four. The first byte of the file also says how the whole picture is shown: bits 0 and 1 tell how colours change, bits 2 to 5 the kind of pixels.

**`.g2f`.** After `G2FZLIB` the rest is packed with zlib. RECOIL also takes files that aren't packed. Unpacked:

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | columns: 32, 40 or 48, in the lower 7 bits; RECOIL ignores bit 7 |
| 1 | 1 | the lowest three bits choose the kind of 4-pixel-wide mode |
| 2 | 1 | number of character sets, less one |
| 3 | columns × 30 | the characters on the screen; bit 7 inverts one |
| | 1,024 for each | character sets |

Call the place after the last character set F. From there:

| Offset from F | Size | Content |
|---|---|---|
| 0 | 30 | character set of each row |
| 30 | 9 × 256 | colours for each line: background, four others, four players |
| 2,334 | 4,096 | positions and sizes of the sprites, two bytes for each line |
| 6,430 | 2,048 | shapes of the sprites |
| 8,478 | 139,200 | not used by RECOIL |
| 147,679 | 1 | how colours change: 1, 2, 3 or `42` |
| 147,934 | 5,760 | program steps that change colours within a line |
| 153,694 | 30 | kind of pixels in each row: 1 small, 2 twice as wide, 4 four times as wide, `FF` empty |

Longer files can have more colours for the VBXE graphics board and, for kind `42`, a second table of inverted characters.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graph2Font), CC0
- [recoil: `recoil.fu` line 20298](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20298)
- [Graph2Font website](http://g2f.atari8.info/)
- [Graph2Font manual](https://g2f.atari8.info/instrukcja_eng.html)
