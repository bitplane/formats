---
id: last-express-graphics
name: "The Last Express pictures"
also_known_as: ["BG", "SEQ", "NIS", "TBM"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["bg", "seq", "nis", "tbm", "dat"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Smoking Car Productions"]
first_released: "<=1997"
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

# The Last Express pictures

Pictures of The Last Express (1997), an adventure game by Smoking Car Productions. Backgrounds, the frames of the actors, the cursors and the font are 15-bit colour or use small palettes of 15-bit colours. The files are in archives with the ending `.hpf`.

| File | Contents |
|---|---|
| `.bg` | a background |
| `.seq` | a sequence of frames of an actor or thing |
| `.nis` | a film scene: backgrounds, frames and sound marks |
| `CURSORS.TBM` | the 48 cursors |
| `FONT.DAT` | the font |

## How to recognise it

None of the files has a mark.

- In a `.bg` file the first four 32-bit numbers fit a screen of 640 × 480, and 28 plus the three sizes that follow is the size of the file.
- `CURSORS.TBM` is 98,496 bytes: 48 places and 48 pictures.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game from its original files |
| Tools by Deniz Özmen | [`express.zip`](http://oezmen.eu/gameresources/) has BG2BMP and BMP2BG for backgrounds, SEQExt for sequences, NISExt for film scenes and HPFExt for the archives, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lastexpress/graphics.cpp), the reader in use now
- An older reader by jvprat (2009), split by kind of file: [`bg.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/bg.cpp), [`seq.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/seq.cpp), [`font.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/font.cpp), [`cursor.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/cursor.cpp) and [`nis.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/nis.cpp). It is based on Deniz Özmen's tools.

## Samples

None recorded yet.

## Original software

The Last Express (1997), published by Brøderbund and Interplay.

## Related formats

None known.

## Technical specification

All numbers are little-endian. A colour is 16 bits: 5 bits each of red, green and blue, with red highest.

### Background (`.bg`)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | x on the screen |
| 4 | 4 | y |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | size of the red data |
| 20 | 4 | size of the blue data |
| 24 | 4 | size of the green data |
| 28 | | red, blue and green data |

Each of the three streams gives one 5-bit value per pixel. For each byte c:

- c below 128: write the value c & 31, (c >> 5) + 1 times.
- c from 128: take the next byte d and copy ((c >> 4) & 7) + 3 values from 4096 − ((c & 15) × 256 + d) places back.

### Sequence (`.seq`)

A 32-bit number of frames and 32 bits that are not used. Then 68 bytes for each frame. Places count from the start of the file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the pixels |
| 4 | 4 | place of the data to erase the frame |
| 8 | 4 | place of the palette |
| 12 | 16 | left, top, right, bottom |
| 28 | 8 | first and last place on the screen, in bytes on a screen of 640 × 480 × 2 |
| 36 | 8 | hot area: x1, x2, y1, y2 |
| 44 | 1 | packing kind |
| 45 | 1 | second kind byte |
| 46 | 22 | for the game: ticks, sound delay, sound action, position, distances and unknown bytes |

The palette holds 16-bit colours. Drawing begins at the first place on the screen and stops at the last one. Kind 255 is different in ScummVM: it begins at the upper left corner and stops at the end of the screen, while the reader of 2009 treats it like the others. That reader also leaves out colour 0.

The data to erase a frame are pairs of 16-bit numbers up to the end of the screen: restore 4 × the first bytes, then skip 4 × the second.

The pixels run on over rows of 640: the end of one row of the frame is followed by a skip to the start of the next. The kinds:

| Kind | Colours |
|---|---|
| 0 | empty frame |
| 3 | 8 |
| 4 | 16 |
| 5 | 32 |
| 7 | 128 |
| 255 | up to 256 |

In the tables below, d is the next byte, and "next row, n" means a skip of 640 − (right − left) + n + 1 places.

**Kinds 3 and 4:** b is the kind.

| Byte c | Meaning |
|---|---|
| below 128 | the colour is the low b bits, the count is the bits above; a count of 0 means that the count is d |
| 10x..... | with bit 5 set, a 13-bit number from the low 5 bits and d: if its top bit is set, skip as many places as its low 12 bits say. If not, or with bit 5 clear, short run of n |
| 11...... | next row, n = low 6 bits |

**Kind 5:** if the low 5 bits are not 0 they are the colour and the top 3 bits the count, where 0 means that the count is d. If they are 0, make a number from c × 8 + d: with bit 10 set, skip as many places as its low 10 bits say; without, short run of n.

**Kind 7:**

| Byte c | Meaning |
|---|---|
| below 128 | one pixel |
| 10...... | repeat d, low 6 bits times |
| 111..... | next row, n = low 5 bits |
| 110..... | with bit 4 set, a 12-bit number from the low 4 bits and d: if its top bit is set, skip as many places as its low 11 bits say. If not, or with bit 4 clear, short run of n |

**Kind 255:**

| Byte c | Meaning |
|---|---|
| below 128 | one pixel |
| 0x80–0xDF | copy ((c >> 3) & 15) + 3 pixels from 2048 − ((c & 7) × 256 + d) places back |
| 0xE0–0xEF | repeat d, (c & 15) + 1 times |
| 0xF0–0xFF | skip (c & 15) × 256 + d places |

**Short run of n:** covers n + 2 places. In ScummVM's present reader it is one pixel of colour 1, n clear places and one more pixel of colour 1, which gives the outline of the drawing. The reader of 2009 skips all n + 2 places. "Next row" does the same: in ScummVM its first and last places are pixels of colour 1.

### Cursors (`CURSORS.TBM`)

48 × two 16-bit numbers, the hot spot x and y, then 48 pictures of 32 × 32 colours.

### Font (`FONT.DAT`)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | palette of 16 colours |
| 32 | 256 | table from character to glyph, one byte each |
| 288 | 256 | width of each character; the next one starts 1 pixel further |
| 544 | 2 | number of glyphs |
| 546 | 144 each | glyphs: 16 × 18 pixels, 4 bits each, high half first |

The colour 0x001F, pure blue, is clear in the reader of 2009. It takes the 512 bytes as one table and measures the widths itself.

### Film scene (`.nis`)

A 32-bit number of chunks, then for each a 16-bit type, a 16-bit time and a 32-bit size. The chunks follow in that order. Types 0x0A and 0x0C are backgrounds, 0x14 is a frame drawn over them, 0x0B and 0x0D choose which background to show, 0x03 is about the sound and 0x20 holds sound. ScummVM draws at 0x15 and 0x16. Only 0x0A, 0x0C, 0x14 and 0x20 have data; in others the size can mean something else.

A picture in a film scene starts with the first 36 bytes of the table above, up to the last place on the screen. The packing kind is the byte at 292. Places count from the start of the chunk.

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/The_Last_Express>
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lastexpress/graphics.cpp)
- [`bg.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/bg.cpp)
- [`seq.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/seq.cpp)
- [`font.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/font.cpp)
- [`cursor.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/cursor.cpp)
- [`nis.cpp`](https://github.com/jvprat/scummvm-express/blob/0792f5a56b3f4bd0f98e4c0f1f50baa04f4f2383/nis.cpp)
