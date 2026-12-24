---
id: gromada-hav
name: "HAV (High Quality Audio Video)"
also_known_as: ["High Quality Audio Video"]
kinds: ["video"]
extensions: ["hav"]
mime_types: []
platforms: ["Windows"]
developers: ["Gromada.com"]
first_released: "<=2008"
date_basis: "sourced limit: version 1.0.1 of the maker's library is of 22 September 2008"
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

# HAV (High Quality Audio Video)

The film file of VideoMach, a program that turns rows of pictures into films and back. It keeps the pictures without loss, in one of three packings by the maker, next to plain sound. The maker gives away a library in C with the whole format, under a free licence.

## How to recognise it

`HAV` and a byte 0 at the start.

## Versions and variants

- Version 1.0.0 of the format, written as 0x01000000. The library knows no other
- Pictures: not packed (1), "fast" (2), "best" (3), "best" with differences (4)

## What opens it

| Program | What it does |
|---|---|
| [VideoMach](http://gromada.com/main/download.php) | the maker's program |
| [libhav](http://gromada.com/hav/dl/libhav-1.0.1.zip) | the maker's library, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Gromada.com, [libhav 1.0.1, source archive](http://gromada.com/hav/dl/libhav-1.0.1.zip): files `hav.h`, `hav.c` and `codecs.c`
- MultimediaWiki, [HAV](https://wiki.multimedia.cx/index.php?title=HAV): names the format

## Samples

None recorded yet.

## Original software

- VideoMach by Gromada.com

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Head** (104 bytes):

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `HAV`, 0 |
| 4 | 4 | size of this head |
| 8 | 4 | version, 0x01000000 |
| 12 | 4 | lowest version that a reader must know |
| 16 | 8 | place of the first table of the pictures |
| 24 | 4 | packing of the pictures, 1 to 4, 0 for none |
| 28 | 4 | not used |
| 32 | 4 | number of pictures |
| 36 | 4 | width |
| 40 | 4 | height |
| 44 | 4 | bits of a pixel: 8, 16 or 24 |
| 48 | 4 | pictures in a second, whole part |
| 52 | 4 | the rest of it, in parts of 1,000,000,000 |
| 56 | 4 | n: every n-th picture stands alone, from the first one on |
| 60 | 4 | not used |
| 64 | 8 | place of the first table of the sound |
| 72 | 4 | packing of the sound, 1 for none |
| 76 | 4 | not used |
| 80 | 4 | number of samples (for all channels together one) |
| 84 | 4 | samples in a second |
| 88 | 4 | channels |
| 92 | 4 | bits of a sample |
| 96 | 4 | samples in a block of sound |
| 100 | 4 | not used |

All places count from the start of the file.

**Tables.** A table has 64 places (8 bytes each) and then the place of the next table (8), 0 in the last. Pictures and sound have tables of their own. Each place leads to a block.

**Blocks** start with the same 16 bytes: name (4: `VID`, `PAL` or `AUD` and a byte 0), size of the block's head (4), version (4), size of the head and the data (4).

| Block | Rest of the head | Data |
| --- | --- | --- |
| `VID` | size of the data (4), packing of this picture (4), palette follows or not (4), place of the palette in use (8) | the picture |
| `PAL` | first colour (4), number of colours (4) | 3 bytes for each colour |
| `AUD` | size of the data (4), packing (4), samples (4) | the samples |

A palette stands right after the data of its picture and holds for the later ones too. The packing in the block counts, not that in the head of the file: a picture that wouldn't get smaller than 95 % is stored without packing.

**Pictures.** With 8, 16 or 24 bits a pixel has 1, 2 or 3 bytes. Rows have no filling. A packed picture starts from the bytes of the last one, in place. All codes run over the end of a row. Bits are read from the highest one.

**Length code.** Count the bits 0 before the first 1, that is z. For z up to 6 the number has 2 × (z + 1) bits, those zeros included. For 7 zeros it has 16 bits, and 256 is added.

**Packing 2, "fast":**

| Bits | Meaning |
| --- | --- |
| `1`, 8 bits | one byte |
| `00`, the bytes of a pixel, length code | the pixel so many times |
| `010`, 6 bits n | copy n + 2 bytes from the row above |
| `011`, 7 bits n | n below 64: leave n + 2 bytes as they were in the last picture. Otherwise a length code L follows: leave L × 64 + n − 126 bytes |

**Packing 3, "best":**

| Bits | Meaning |
| --- | --- |
| `11`, 8 bits | one byte |
| `0000`, the bytes of a pixel, length code | the pixel so many times |
| `00010`, 7 bits n | copy n + 2 bytes from the row above |
| `00011`, 7 bits n | leave bytes as they were, as with `011` above |
| 12 bits v, from 0x200 to 0x5FF | do copy number v − 0x200 of the list again: the same bytes from the same place, in the same number |
| 12 bits v, from 0x600 to 0xBFF, length code L | copy L bytes from nearby. Put this place and L in the list |

For the last one take a = (v − 0x600) / 64, rounded down, and b as the rest. The bytes come from d bytes before, one after the other, so that they can overlap. With a from 0 to 11, d = 64 + a × row − b; from 12 to 23, d = (a − 11) × row − b, where row is the bytes of a row.

The list has 1024 entries. The first goes to number 0, and after number 1023 it starts again at 0. It is empty at the start of each picture. An entry holds the place where the copy was written, not where it came from.

**Packing 4** is unpacked like 3. Then each byte is added to the byte of the same colour one pixel before, over the whole picture and across the ends of rows, starting from 0. Bytes left as they were come from the finished last picture, and are added up like all others.

## Open questions and notes

- The library doesn't say which row comes first, the order of the colours, or how 16 bits are shared among them.
- In files by this library the size at offset 12 of a `PAL` block is only 24: the size of the colours is added to another head by what looks like a slip.
- This rests on the maker's own library. No search for a second reader was made.

## Sources

- [What's new in libhav 1.0.1](http://gromada.com/hav/dl/libhav-1.0.1.zip), in the same archive, for the date
- [HAV](https://wiki.multimedia.cx/index.php?title=HAV)
