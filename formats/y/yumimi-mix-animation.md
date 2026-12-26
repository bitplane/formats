---
id: yumimi-mix-animation
name: "Animations of Yumimi Mix (ACUT and ABLK)"
also_known_as: ["yumimi-cut", "yumimi-ablk"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Mega CD"]
developers: ["Game Arts"]
first_released: "<=1993"
date_basis: "sourced limit: year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["extension"]
---

# Animations of Yumimi Mix (ACUT and ABLK)

Two kinds of file from Yumimi Mix (ゆみみみっくす), an interactive cartoon by the Japanese maker Game Arts for the Mega CD (1993). `ACUT` is a scene made of four layers of tiles, `ABLK` holds backgrounds and figures or a row of whole pictures. All pictures are built from tiles of 8 × 8 pixels.

## How to recognise it

The file starts with the letters `ACUT` or `ABLK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both kinds. Its list of formats says: for `ACUT` "Decoding is incomplete and timings are often wrong", for `ABLK` "Only individual sprites are decoded, colours may be wrong too" |
| [YUMIX](https://www.vector.co.jp/soft/dos/art/se015530.html) by ＡＯＩ☆ (PC-98, closed) | plays the whole cartoon from the disc of the Mega CD |
| [YUMIX/V](https://www.vector.co.jp/soft/dos/art/se022025.html) by 雅(MASA) (DOS, closed) | the same on ordinary PCs |

This comes from the source, the documentation or the format list of each tool. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/yumimi.rs`: a reader
- [YUMIX](https://www.vector.co.jp/soft/dos/art/se015530.html) and [YUMIX/V](https://www.vector.co.jp/soft/dos/art/se022025.html) at Vector, in Japanese: what the players can do. The layout is not described

## Samples

- [Yumimi Mix for Windows](https://archive.org/details/YumimiMixWindows) at the Internet Archive. The disc image was not opened for this page, so it is not known if its files are the same

## Original software

- [Yumimi Mix for Windows](https://archive.org/details/YumimiMixWindows) at the Internet Archive
- [Manual of the version for the Mega CD, 1993](https://archive.org/details/Yumimi_Mix_1993_Game_Arts_JP) at the Internet Archive

## Related formats

None known.

## Technical specification

Numbers have the **high** byte first. The screen has 336 × 240 pixels. A colour has 2 bytes: the lowest 5 bits are red, the next 5 green, the next 5 blue. The highest bit means "transparent".

**ACUT.** After the 4 letters come parts, each with its kind (2 bytes), the size of its data (4 bytes) and the data:

| Kind | Data |
|---|---|
| 1 | commands |
| 2 | packed tiles, into the store |
| 3 | list that moves tiles from the store to their numbers |
| 4, 7 | map of a layer: unknown (2 bytes), layer (2), width and height in tiles (2 each), packed map |
| 5 | palette of a layer: layer, first colour, number of colours (2 bytes each), colours |
| 8 | plain tiles, into the store: number (2 bytes), 64 bytes for each |

There are four layers with a palette each, and numbers above 3 count as 3. There is room for 8192 tiles of 64 pixels, row by row, one byte for each pixel.

*List (kind 3).* Each entry is a number of 2 bytes. 0x8000 ends the list. If the number is below 0x4000, the next tile of the store gets the number of the low 13 bits. Otherwise the count of tiles follows (2 bytes), and so many tiles go to this number and the next ones.

*Map.* Each entry has 2 bytes: the low 13 bits are the number of the tile. An entry 0 draws nothing, so the old content stays. The first row comes first.

*Picture.* When a list of commands (kind 1) holds the command 0x4001, the new maps are drawn and the layers are laid over each other, layer 0 at the bottom. A pixel of a higher layer is seen if it isn't transparent. All layers start as transparent.

*Commands.* 2 bytes each, with these numbers behind them (2 bytes each). Only 0x4000 and 0x4001 have a known meaning:

| Command | Numbers | Meaning |
|---|---|---|
| 0x4000 | 0 | end of the list |
| 0x4001 | 1 | show the picture; the number is probably the time |
| 0x4002 | 1 | perhaps clears a picture |
| 0x4004 | 2 | perhaps draws a layer |
| 0x4005 | 3 | perhaps moves a layer |
| 0x4006, 0x4007 | 2 | perhaps a fade |
| 0x4008 | 4 | perhaps sets a figure |
| 0x4009 | 4 | perhaps changes colours |
| 0x400A | 2 | unknown |
| 0x400B | 1 and more | the first number is the kind: 1 has one more number, 2 none, 3 three |
| 0x400C | 1 | unknown |

The tool does nothing with the unknown ones. It shows 10 pictures in a second.

**Packed map:**

| Byte | Meaning |
|---|---|
| 0x80–0xFF | becomes the high byte of all following entries, with its highest bit |
| 0x00–0x0F | byte + 1 low bytes follow |
| 0x10 | end |
| 0x11–0x1F | a low byte v follows: the entries v, v + 1, v + 2 and so on, low 4 bits + 1 of them |
| 0x20–0x2F | the same, going on from the last value of such a row |
| 0x30–0x3F | a low byte follows and is written low 4 bits + 2 times. It is also put into a store with four places, which are filled in turn |
| 0x40–0x7F | the low byte from place (byte / 16) − 4 of the store, low 4 bits + 2 times |

The high byte starts with 0. The low byte of a rising row goes from 255 back to 0, and the high byte stays.

**Packed tiles.** Number of tiles (2 bytes), then steps that give pixels. There are two stores A and B with the places 1 to 7. A new colour goes into the next place, after 7 comes 1. There is also a base colour, at first 0, and a pair of colours.

| Bits of the byte | Meaning |
|---|---|
| 00 iii nnn | colour from place i of A. If i is 0, a new colour follows and goes into A. If n isn't 0, it becomes the base colour. n = 7: a byte follows that takes the place of n; 0 there is the end of the data. The colour is written n + 2 times |
| 01 0 mmmmm | a new pair of colours follows, then as below |
| 01 1 mmmmm | five pixels, the highest bit first: 0 is the first colour of the pair, 1 the second |
| 10 0000 nn | n + 1 new colours follow, one pixel each. They go into B |
| 10 0iii nn | n + 1 pixels from B, from place i on; after 7 comes 1 |
| 10 1000 nn | n + 5 pixels, each like the one 8 pixels before, that is above it in the tile |
| 10 1iii nn | n + 1 pixels from A, from place i on; after 7 comes 1 |
| 11 iii nnn | one pixel from place i of B. If i is 0, a new colour follows and goes into B. n = 7: a byte follows that takes the place of n; 0 there is the end of the data. Then the base colour is written n + 1 times |

**ABLK.** At offset 4 stands a list of offsets (4 bytes each), which count from offset 4. The first one gives the size of the list. The highest 4 bits of the last one are 15, and it marks the end of the data, which the tool takes to be the end of the file. Only the low 24 bits are the offset. If the letters `GI` follow the list, the file is a row of pictures:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `GI` |
| 2 | 1 | unknown |
| 3 | 1 | bits of a pixel, 8 or 16 |
| 4 | 4 | unknown |
| 8 | 2 | width, a multiple of 8 up to 336 |
| 10 | 2 | height, a multiple of 8 up to 240 |
| 12 | 4 | unknown |

- 8 bits: first colour and number of colours (2 bytes each), the colours, a packed map and packed tiles as above. The numbers of the map count in these tiles. Palette and picture stay for the next one.
- 16 bits: one colour for each pixel, tile by tile, each row by row.

Otherwise the file holds backgrounds and figures:

1. 64 colours of 2 bytes: bits 0 to 2 are red, bits 4 to 6 green, bits 8 to 10 blue
2. number of tiles, number of backgrounds less 1, number of figures (2 bytes each)
3. packed tiles with 4 bits for a pixel, the upper half first
4. the backgrounds, each a packed map
5. the figures: x, y, width, height in pixels (2 bytes each), then one number for each tile (2 bytes)
6. size of a list of commands (2 bytes) and this list, not known

The tiles of a background and of a figure go **column by column**, each from the top down. A column of a background has 64 tiles, and only what fits on the screen is drawn. The colour 0 is transparent. The figures use the colours from 16 on.

*Tiles.* If the first byte isn't 0x80, there are steps that write pairs of pixels. The high 2 bits are the kind, n is the low 6 bits + 1:

| Kind | Meaning |
|---|---|
| 0 | 2 × n pixels with colour 0 |
| 1 | 2 × n pixels with colour 15 |
| 2 | a byte follows; its two pixels are written n times. 0x80, that is n = 1, is the end |
| 3 | n bytes with two pixels each follow |

If the first byte is 0x80, the unpacked size in bytes follows (4 bytes) and then groups of 4 bits, the upper half of a byte first: a colour, then a group k. If k is below 8, there are k + 1 pixels. Otherwise a third group m follows, and there are (k − 8) × 16 + m + 9.

*Map of a background.* Numbers of 2 bytes:

| Highest 2 bits | Meaning |
|---|---|
| 0 | one entry, the number itself |
| 1 | the low 8 bits + 1 times the value that was last used with kind 2, at first 0 |
| 2 | the low 14 bits are the value. A byte n follows, and the value is written n + 1 times |
| 3 | the same, but the value rises by 1 each time |

0xFFFF is the end. It also ends when there are 5120 entries; the number read next is lost then, usually it is the end mark.

## Open questions and notes

- For pictures of 16 bits that are wider than the screen the tool skips only half of the bytes. This looks like a slip, but it checks before that the width is at most 336.
- There are several versions of the game. The source of the open tool doesn't say which one it was made for.
- This rests on one tool with a reader for each kind. No search for a second one was made.

## Sources

- Date: [manual of the version for the Mega CD](https://archive.org/details/Yumimi_Mix_1993_Game_Arts_JP), which the Internet Archive dates to 1993
- [YUMIX at Vector](https://www.vector.co.jp/soft/dos/art/se015530.html)
- [YUMIX/V at Vector](https://www.vector.co.jp/soft/dos/art/se022025.html)
- [Yumimi Mix for Windows](https://archive.org/details/YumimiMixWindows)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
