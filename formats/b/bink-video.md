---
id: bink-video
name: "Bink Video"
also_known_as: ["BIK", "Bink", "Bink 2", "BK2"]
kinds: ["video"]
extensions: ["bik", "bik2", "bk2", "tgr"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS", "macOS", "game consoles"]
developers: ["RAD Game Tools"]
first_released: "<=1999"
date_basis: "sourced limit: the maker's [list of changes](https://web.archive.org/web/20011212073836/http://radgametools.com/down/bink/changes.html), which begins with version 0.8a of 22 March 1999"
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

# Bink Video

The film format that followed [Smacker](../s/smacker.md) in games, with true colour. The picture is made of a brightness plane and two colour planes, and each plane of squares of 8 × 8 pixels that are copied, filled, drawn with a few colours, or packed much like JPEG. All data of one kind for a row of squares lies together.

## How to recognise it

`BIK` and a small letter at the start (Bink 1), or `KB2` and a small letter (Bink 2). In some games the film comes after other blocks of 512 bytes, the first of which starts with `SMUS`.

## Versions and variants

- `BIKb`: an old form with another order of data, see the end
- `BIKf`, `BIKg`, `BIKh`, `BIKi`, `BIKk`: the usual form. From `h` on the two colour planes change places
- `KB2` with `a`, `d` and `f` to `k`: Bink 2. The file is the same, but the packing of the pictures is a new one, which isn't described here

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts Bink 1 |
| [ScummVM](https://www.scummvm.org/) | plays Bink 1 from `f` to `i`, and Bink 2 of the kinds `f` and `g` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`bink.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/bink.c), [`bink.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bink.c), [`binkdata.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/binkdata.h) and [`binkdsp.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/binkdsp.c) of the decoder: reader and tables for Bink 1
- ScummVM, [`bink_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/bink_decoder.cpp): another reader for Bink 1
- ScummVM, [`bink2_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/bink2_decoder.cpp): reader for Bink 2

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://www.radgametools.com/bnkdown.htm), the present RAD Video Tools for Windows, and players for macOS and Linux
- [RAD Video Tools of 2000](https://web.archive.org/web/20000818034711/http://www.radgametools.com:80/down/bink/radtools.exe), for Windows, 1 MB, saved on 18 August 2000
- [Bink player for Classic Mac OS](https://web.archive.org/web/20000818034741/http://www.radgametools.com:80/down/bink/BinkMac.HQX), saved in 2000
- [Bink SDK 1.9c](https://archive.org/details/binksdk-1.9c), 2008

None of them was opened for this page.

## Related formats

- [Smacker](../s/smacker.md): the older format of the same maker with 256 colours

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | signature |
| 4 | 4 | size of the file less 8 |
| 8 | 4 | number of frames |
| 12 | 4 | size of the largest frame |
| 16 | 4 | not used by the readers |
| 20 | 4 | width |
| 24 | 4 | height |
| 28 | 4 | frames in a second, number above the line |
| 32 | 4 | the same, number below the line |
| 36 | 4 | flags. 0x00100000: with transparency, 0x00020000: only grey |
| 40 | 4 | number n of sound tracks |

Then, only in `BIKk`, `KB2i`, `KB2j` and `KB2k`, 4 bytes of unknown use. Then:

| Size | Meaning |
| --- | --- |
| 4 × n | size of the largest part of each track after unpacking |
| 4 × n | for each track: samples in a second (2) and flags (2). 0x1000: second kind of packing, 0x2000: two channels, 0x4000: 16 bits |
| 4 × n | number of each track |
| 4 × frames | place of each frame in the file. Bit 0 marks a key picture and is not part of the place |

A frame ends where the next one starts. It holds for each sound track a size (4) and as many bytes. If they are 4 or more, the first 4 tell the size after unpacking. The rest of the frame is the picture.

## Picture of Bink 1

All bits are read from the lowest bit of a byte to the highest, and a number of more bits has its lowest bit first.

With transparency its plane comes first. From `BIKi` on 4 bytes are skipped before the plane of transparency, and 4 more before the others. Then come the brightness Y and the two colour planes, first U and then V, from `BIKh` on first V and then U. The colour planes have half the width and height. After each plane the data goes on at a multiple of 32 bits.

In `BIKk` a plane starts with a bit. 1: the whole plane has the value of the next 8 bits.

**Small code trees.** Many values have 4 bits and are packed with one of 16 fixed tables of codes. A tree is stored as:

1. 4 bits, number of the table. 0: the values are stored plainly in 4 bits, and nothing else follows.
2. A bit. If it is 1: 3 bits for a number m, then m + 1 values of 4 bits, which come first in the order. The missing values follow from the smallest to the largest.
3. If it is 0: 2 bits for a number m. The order starts with 0 to 15. Then m + 1 times, with s = 1, 2, 4, 8: each two neighbouring lists of s values are merged into one. A bit 0 takes the next value of the first list, 1 that of the second, until one list is empty. The rest of the other follows without bits.

The first value in the order has the first code of the table, and so on. The 16 tables are in `binkdata.h` of FFmpeg (`bink_tree_bits` and `bink_tree_lens`) and are not copied here.

**Lists.** A plane has nine lists of values. At the start of the plane the trees are read in this order. bw is the number of squares in a row, w the width of the plane rounded up to a multiple of 8:

| List | Trees | Bits of the count |
| --- | --- | --- |
| kinds of squares | 1 | for w / 8 + 511 |
| kinds of double squares | 1 | for w / 16 + 511 |
| colours | 16 for the upper half, then 1 for the lower half | for bw × 64 + 511 |
| patterns | 1 | for bw × 8 + 511 |
| x of copies | 1 | for w / 8 + 511 |
| y of copies | 1 | for w / 8 + 511 |
| first value, whole squares | none | for w / 8 + 511 |
| first value, differences | none | for w / 8 + 511 |
| lengths | 1 | for bw × 48 + 511 |

"Bits for a number" means as many bits as are needed to write it.

Before each row of squares each list gets new values if all it had are used up, in the same order. First comes the count with the given number of bits. If it is 0, the list gets no more values in this plane. Then:

- **Kinds:** in `BIKk` the count is first changed by exclusive or with 0xBB. A bit 1: a value of 4 bits is meant for all. Else each has a code from the tree. Values from 12 on repeat the last value below 12: 12, 13, 14 and 15 stand for 4, 8, 12 and 32 times.
- **Lengths:** a bit 1: a value of 4 bits is meant for all. Else a code for each.
- **x and y:** the same, but after each value that is not 0 there is a bit for the sign, 1 is minus.
- **Patterns:** two codes for each, lower half first.
- **Colours:** a bit 1: one colour for all, else a colour for each. The upper half is read with the tree whose number is the last upper half (0 at the start of the plane), then the lower half with the last tree. Before `BIKi` the result is changed: below 128 it is 128 + value, from 128 on it is 256 − value.
- **First values:** the first has 11 bits. In the list for differences it has 10 bits and then, if it isn't 0, a bit for the sign. The others follow in groups of 8: 4 bits tell how many bits a difference has. If that is 0, all 8 are the same as the last one. Else each is a difference to the last one, and if it is not 0 a bit for the sign follows.

**Squares** go from left to right and from top to bottom, 8 × 8 pixels each:

| Kind | Meaning |
| --- | --- |
| 0 | stays as in the last picture |
| 1 | a double square of 16 × 16, see below |
| 2 | copy from the last picture, moved by x and y |
| 3 | colours with lengths |
| 4 | copy and small differences |
| 5 | packed square |
| 6 | one colour |
| 7 | copy and packed differences |
| 8 | two colours and 8 patterns, one for each row. The lowest bit is the left pixel, 0 is the first colour |
| 9 | 64 colours |

**Double square.** It stands for four squares. In the second row of squares, and only there, the value 1 means that two squares were already drawn by it. Its own kind comes from the list for double squares and can be 3, 5, 6, 8 or 9. A square of 8 × 8 is made and each pixel doubled in both directions.

**Colours with lengths (3).** 4 bits choose one of 16 orders to walk over the 64 pixels (`bink_patterns` in `binkdata.h`). Then again and again: a length + 1 from the list, and a bit. 1: one colour for all of them, 0: a colour for each. This ends when 63 or 64 pixels are done. After 63 there is one more colour.

**Packed square (5 and 7).** The first value comes from the list for whole squares or differences. The others are read bit by bit from the highest level down. There is a work list with the entries (4, group), (24, group), (44, group), (1, single), (2, single), (3, single). 4 bits tell the number of levels. For each level b from the number − 1 down to 0, go through the list from its start to its end, with entries that were added meanwhile. Skip entries that are used up. For the others read a bit, and with 0 go on to the next one:

- (c, group): it becomes (c + 4, open). Then the four numbers c to c + 3 are treated as below.
- (c, open): it becomes (c, four), and (c + 4, four), (c + 8, four) and (c + 12, four) are added at the end. The list goes on with the same entry.
- (c, four): it is used up. The four numbers c to c + 3 are treated as below.
- (c, single): it is used up, and number c gets a value.

Each of the four: a bit 1 puts it as single at the front of the list, so it is only asked at the next level. A bit 0 gives it a value now. After a group the list goes on with the same entry.

A value has b more bits, on top of which stands a 1. Then comes the sign, 1 is minus. For b = 0 there is only the sign.

Then 4 bits choose one of 16 tables of factors. Each value is multiplied with its factor and divided by 2048. The tables for whole squares and differences and the zigzag order `bink_scan` are in `binkdata.h`. The transform back to pixels is a cosine transform in whole numbers, in `binkdsp.c`. For kind 7 the result is added to the copied square.

**Small differences (4).** 7 bits give a number v. 3 bits give the highest level m, and the levels go from 2 to the power of m down to 1. The work list starts with (4, group), (24, group), (44, group), (0, four). In each level first every number that already has a value gets a bit, 1 makes its amount larger by the level. Then the list is walked as above, where a new value is the level itself with a sign. Every value that is new or made larger counts, and after v + 1 of them all is done. The 64 numbers are in the order `bink_scan` and are added to the copied square without a transform.

## BIKb

There is only one picture in memory, so copies are made from the picture itself while it changes. No trees are used. Before each row of squares ten lists are filled, each with a count of 13 bits and values with a fixed number of bits:

| List | Bits | Signed |
| --- | --- | --- |
| kinds | 4 | |
| colours | 8 | |
| patterns | 8 | |
| x | 5 | yes |
| y | 5 | yes |
| first value, whole squares | 11 | |
| first value, differences | 11 | yes |
| factors, whole squares | 4 | |
| factors, differences | 4 | |
| count for small differences | 7 | |

Signed values are stored with half of the range added (16 or 1024). In the first picture 15 is taken away from y.

| Kind | Meaning, as above |
| --- | --- |
| 0, 1 | colours with lengths. The bit comes before the length, and the lengths aren't in a list: they have 6 bits for the pixels 0 to 31, 5 up to 47, 4 up to 55, 3 up to 59, 2 for 60 and 61, 1 for 62, and none for 63 |
| 2 | packed square |
| 3 | copy and small differences |
| 4 | copy and packed differences |
| 5 | one colour |
| 6 | two colours and patterns |
| 7 | copy |
| 8 | 64 colours |

The tables of factors are worked out from other numbers, see `binkb_calc_quant` in FFmpeg.

## Open questions and notes

- The packing of the sound, of Bink 2, and the tables named above are not on this page.
- ScummVM reads only `f` to `i`, FFmpeg also `b` and `k`.

## Sources

- Date: the maker's [list of changes](https://web.archive.org/web/20011212073836/http://radgametools.com/down/bink/changes.html), which begins with version 0.8a of 22 March 1999
- Name and maker: <https://en.wikipedia.org/wiki/Bink_Video>
- [`bink.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/bink.c)
- [`bink.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/bink.c)
- [`binkdata.h`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/binkdata.h)
- [`binkdsp.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/binkdsp.c)
- [`bink_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/bink_decoder.cpp)
- [`bink2_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/bink2_decoder.cpp)
