---
id: tlg-kirikiri
name: "TLG (KiriKiri)"
also_known_as: []
kinds: ["raster"]
extensions: ["tlg"]
mime_types: []
platforms: ["Windows"]
developers: ["W.Dee"]
first_released: "~2003"
date_basis: "estimate, with a sourced limit of >=1998"
registry_ids:
  just_solve: "TLG (KiriKiri)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# TLG (KiriKiri)

A picture without loss from KiriKiri, a free Japanese program for making story games. KiriKiri was written by W.Dee and first came out in 1998.

## How to recognise it

TLG files may or may not start with a 15-byte "Structured Data Stream" header, of which the first 11 bytes are `"TLG0.0" 00 "sds" 1A`.

Following that, or at the beginning of the file, is an 11-byte signature.

For TLG5, the signature is `"TLG5.0" 00 "raw" 1A`.

For TLG6, the signature is `"TLG6.0" 00 "raw" 1A`.

## Versions and variants

| Version | Made for |
|---|---|
| TLG5 | fast unpacking |
| TLG6 | smaller files, a little slower; can also lose a little |
| TLG0 | a wrapper with notes around one of the others |

From the KiriKiri source.

## What opens it

| Program | What it does |
|---|---|
| KiriKiri Z | reads TLG5 and TLG6 |
| wuimg | reads TLG5 only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <https://web.archive.org/web/20121213070736/http://kikyou.info/tvp/files/> (archived copy)

## Documentation

- [KiriKiri Z: `LoadTLG.cpp`](https://github.com/krkrz/krkrz/blob/fd5c4baa6a2ef5978db1bd043634351f48667daf/visual/LoadTLG.cpp), source code

## Samples

There are a few TLG files in the source distribution, e.g. [kr2_224r3_src.tar.gz](https://web.archive.org/web/20151028052009/http://files.kikyou.info/tvp/files/kr2_224r3_src.tar.gz) (archived copy).

## Original software

- [KiriKiri Z](https://github.com/krkrz/krkrz), source code of the newer version

## Related formats

None known.

## Technical specification

From the KiriKiri source. Numbers have 4 bytes, low byte first, if nothing else is said. All sums on this page are modulo 256. Rows go from top to bottom.

### TLG0

After the 11 bytes of the signature comes the size of the picture inside, 4 bytes, and then that picture with its own signature. Then follow parts with a 4-letter name, a size and data. The part `tags` holds notes as text, such as `4:LEFT=2:20,`: the length of the name, the name, the length of the value, the value, and always a comma.

### TLG5

After the signature come the number of channels (1 byte, 3 or 4), the width, the height, the height of a strip, and a list with the size of each strip, 4 bytes each, which a reader can skip.

A strip has one block for each channel, in the order blue, green, red, opacity. A block has a byte for the kind (0 packed, otherwise plain), the size of its data, and the data.

The packing is a form of LZSS with a window of 4096 bytes, which is filled with zeros. Writing starts at place 0. The window and the place are kept from block to block; plain blocks are not written to it. A byte of flags stands before each 8 items, lowest bit first:

- 0: one plain byte.
- 1: a copy, 2 bytes. The place in the window is the first byte plus 256 × the lower 4 bits of the second. It is a place, not a distance. The length is the upper 4 bits of the second byte, plus 3. If that makes 18, one more byte follows and is added to the length.

To get the pixels, add green to blue and to red. Then add up each channel along the row, starting from 0, and add the pixel above. Nothing is added in the first row. Opacity is not mixed with green. With 3 channels the picture is solid.

### TLG6

After the signature come 4 bytes: the number of channels (1, 3 or 4) and three zeros. Then come the width, the height, the length of the longest bit stream, the size of the packed filter list, and that list. The picture is cut into blocks of 8 × 8 pixels, smaller at the right and bottom edges.

**Filter list**: one byte for each block, row by row, packed as in TLG5. Here the window begins with 512 groups of 8 bytes: four times i, then four times j, for each i from 0 to 31 and in it each j from 0 to 15. Writing starts at 0.

**Values**: for each row of blocks there is one bit stream for each channel, in the order blue, green, red, opacity. In front of it is a number: the upper 2 bits are the method, of which only 0 is used, and the others are the length in bits. The stream is filled up to a whole byte. The lowest bit of a byte comes first.

1. The first bit is 1 if the stream begins with values that are not zero, and 0 if it begins with zeros. After that, runs of the two kinds take turns.
2. The length of a run is written as n zero bits, a 1 bit and n more bits, lowest first. The length is 2ⁿ plus these bits.
3. A value that isn't zero is written as q zero bits, a 1 bit and k more bits, lowest first. That makes v = q × 2ᵏ plus the k bits. If v is odd, the value is (v >> 1) + 1. If it is even, the value is −(v >> 1) − 1.
4. If all bits left in the 4 bytes from the current byte on are 0, q is in the fifth byte instead, and the k bits begin right after that.

For k a reader keeps a sum a and a counter n, which start at 0 and 3 in each stream. The table below says for each n how many values of a, counted from 0, have k = 0, 1, 2 and so on. After each value that isn't zero, v >> 1 is added to a, and n goes down by one. When n falls below 0, a is halved and n is 3 again.

| n | k = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 3 | 7 | 15 | 27 | 63 | 108 | 223 | 448 | 130 |
| 1 | 3 | 5 | 13 | 24 | 51 | 95 | 192 | 384 | 257 |
| 2 | 2 | 5 | 12 | 21 | 39 | 86 | 155 | 320 | 384 |
| 3 | 2 | 3 | 9 | 18 | 33 | 61 | 129 | 258 | 511 |

**Order in a block**: the values of the first block come first, then those of the next. Rows 0, 2, 4 and 6 of a block run from left to right, the others from right to left. In every second block (the 2nd, 4th and so on) the rows are stored from bottom to top; the direction still goes by the real number of the row.

**Colours**: the filter byte, divided by 2, says how to mix the three values b, g and r:

| Filter | Blue | Green | Red |
|---|---|---|---|
| 0 | b | g | r |
| 1 | b+g | g | r+g |
| 2 | b | g+b | r+b+g |
| 3 | b+r+g | g+r | r |
| 4 | b+r | g+b+r | r+b+r+g |
| 5 | b+r | g+b+r | r |
| 6 | b+g | g | r |
| 7 | b | g+b | r |
| 8 | b | g | r+g |
| 9 | b+g+r+b | g+r+b | r+b |
| 10 | b+r | g+r | r |
| 11 | b | g+b | r+b |
| 12 | b | g+r+b | r+b |
| 13 | b+g | g+r+b+g | r+b+g |
| 14 | b+g+r | g+r | r+b+g+r |
| 15 | b | g+2b | r+2b |

**Neighbours**: the result is added to a guess, for each channel alone. If the lowest bit of the filter byte is 1, the guess is the mean of the pixels to the left and above, rounded up. If it is 0, look at the pixel to the left, the one above and the one above left. If the last is not smaller than both others, the guess is the smaller of them. If it is not larger than both, the guess is the larger. Otherwise it is left + above − above left. Outside the picture all pixels are 0, but with 3 channels their opacity is 255.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_visual_novel_engines>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TLG_(KiriKiri)), CC0
- [KiriKiri Z: `LoadTLG.cpp`](https://github.com/krkrz/krkrz/blob/fd5c4baa6a2ef5978db1bd043634351f48667daf/visual/LoadTLG.cpp)
- [KiriKiri Z: `tvpgl.c`](https://github.com/krkrz/krkrz/blob/fd5c4baa6a2ef5978db1bd043634351f48667daf/visual/tvpgl.c)
- [wuimg: `src/lib/tlg.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/tlg.c)
