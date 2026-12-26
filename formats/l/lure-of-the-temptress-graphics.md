---
id: lure-of-the-temptress-graphics
name: "Lure of the Temptress graphics"
also_known_as: []
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["vga", "ega"]
mime_types: []
platforms: ["DOS", "Amiga", "Atari ST", "Atari STE"]
developers: ["Revolution Software"]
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

# Lure of the Temptress graphics

Graphics of Lure of the Temptress (1992), an adventure game by Revolution Software. The DOS version keeps its rooms, figures, films, palettes and cursors as numbered entries in four files, `disk1` to `disk4`, with the ending `.vga` or `.ega`. Two related kinds of packing are used, both built on a table of the four most likely next colours for each colour.

## How to recognise it

The files start with the letters `heywow`. The two bytes after them are the number of the file, and `.ega` files count from 5. The entries have no marks.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the DOS version from its original files |
| [PyLure](https://github.com/bwalshe/PyLure) | Python: reads the four files and draws a room from the VGA version |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`decode.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/decode.cpp) has the packing, [`disk.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/disk.cpp) the files, [`hotspots.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/hotspots.cpp) the figures, [`animseq.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/animseq.cpp) the films and [`palette.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/palette.cpp) the palettes
- PyLure: [`resource.py`](https://github.com/bwalshe/PyLure/blob/473f08b893c170566d8679de6a3626267820bc4c/pylure/resource.py) and [`room.py`](https://github.com/bwalshe/PyLure/blob/473f08b893c170566d8679de6a3626267820bc4c/pylure/room.py)

## Samples

None recorded yet.

## Original software

Lure of the Temptress. ScummVM offers it for free on its [games page](https://www.scummvm.org/games/).

## Related formats

- [Broken Sword sprites and screens](../b/broken-sword-graphics.md): later games by the same maker

## Technical specification

Numbers are little-endian unless noted.

### The file

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `heywow` |
| 6 | 2 | number of the file, big-endian; can be 0 |
| 8 | 191 × 8 | entries |

An entry:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | ID; 0xFFFF for an empty place |
| 2 | 1 | not used |
| 3 | 1 | not 0: add 65,536 to the size |
| 4 | 2 | size |
| 6 | 2 | place in the file, in units of 32 bytes |

### Palettes

VGA: 3 bytes per colour, red, green, blue, 0 to 63. EGA: 16 or 17 bytes, one of the 64 EGA colours each. The palette of a VGA room picture has the ID (picture ID & 0xFFE0) − 1.

### Room pictures, VGA

320 pixels wide, one byte per pixel. Colour 0 is clear in the layers that lie over the background. The game leaves the top 8 rows for its menu line.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1024 | for each of the 256 colours, the four colours most likely to follow it |
| 1024 | 4 | place of the byte stream, from the start of the entry |
| 1028 | | bit stream, highest bit first |

The first pixel is the next byte of the byte stream. After that the bits say, with c as the last colour:

| Bits | Meaning |
|---|---|
| 00 | first likely colour of c |
| 100 | second |
| 101 | third |
| 110 | fourth |
| 111 | a new colour, from the byte stream |
| 01 | repeat c; the count is the next byte. If it is 0, one more byte follows, and if that is 0 too the picture ends; if not, nothing is written |

### Room pictures, EGA

32 colours, 5 bits each. The first 16-bit number is 0x0140 or 0x0141, big-endian, which tells this kind from the VGA one. The data starts at byte 6 as one stream of bits, highest bit first:

1. The table: for each of the 32 colours the four most likely next ones, 5 bits each.
2. The first pixel, 5 bits.
3. The codes:

| Bits | Meaning |
|---|---|
| 0 | first likely colour of c |
| 100 | second |
| 101 | third |
| 110 | fourth |
| 111 + 5 bits | if the 5 bits are none of the four likely colours, they are a new colour. If they are one of them, they mean a repeat |

For a repeat, the four likely colours stand for counts of 16, 8, 6 and 5 bits, first to fourth. The count follows. A 16-bit count of 0 ends the picture. ScummVM repeats c for the last three, and for the 16-bit count the first likely colour of c. After a repeat, c is the same as before.

### Figures

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames, n |
| 2 | 2 × n | pixels in each frame; for some figures the frames start at the places these numbers give, not where the picture before ends |
| 2 + 2n | 6 | skipped; meaning not known |
| 8 + 2n | 32 | table: for each of the 16 colours the four most likely next ones, 4 bits each |
| 40 + 2n | | bits |

The codes are those of the EGA rooms with 4 bits per colour, and the first pixel is 4 bits. But here ScummVM repeats c for all four counts, also the one of 16 bits. The result has two pixels to a byte, high half first, and the frames follow one another. The width and height of a figure are not here but in the game's own tables, as is the number to add to each pixel to reach its part of the palette.

### Films

One entry, packed like a VGA room even in the EGA version.

- **VGA:** the first 64,000 bytes are the opening screen, and changed pixels follow. The entry with the next ID holds lengths, in turn how many pixels to copy and how many to leave. A length is one byte, or a 16-bit number after a 0 byte. A frame ends when 64,000 places are done.
- **EGA:** the opening screen of 192 rows, for the part below the menu line (30,720 bytes), then for each frame a count and that many bytes that list the changed blocks, then in turn one byte of places to skip and one byte of bytes to copy. Four bytes hold 8 pixels, one byte per plane, lowest bit first. The places count such bytes, from the first row below the menu line.

### Cursors and font

Entry 1 holds the cursors, 16 × 16 pixels of one byte. Entry 4 is the font, 8 bytes for each letter from the space on, one bit per pixel.

## Open questions and notes

- PyLure adds 4,096 to the size of a large entry where ScummVM adds 65,536. The second fits a size field of 16 bits.
- The Amiga and Atari ST versions are not covered by either reader.

## Sources

- <https://wiki.scummvm.org/index.php/Lure_of_the_Temptress>
- [`decode.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/decode.cpp)
- [`disk.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/disk.cpp)
- [`hotspots.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/hotspots.cpp)
- [`animseq.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/animseq.cpp)
- [`palette.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/lure/palette.cpp)
- [`resource.py`](https://github.com/bwalshe/PyLure/blob/473f08b893c170566d8679de6a3626267820bc4c/pylure/resource.py)
- [`room.py`](https://github.com/bwalshe/PyLure/blob/473f08b893c170566d8679de6a3626267820bc4c/pylure/room.py)
