---
id: cryo-hnm-1
name: "HNM film, first versions (Cryo)"
also_known_as: []
kinds: ["video"]
extensions: ["hnm"]
mime_types: []
platforms: ["DOS"]
developers: ["Cryo Interactive"]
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
needs: ["date", "samples"]
---

# HNM film, first versions (Cryo)

Films with 256 colours and 320 × 200 pixels from the early games of Cryo. There are two forms, which the reader calls version 0 and version 1. Version 0 was used only for a logo in two or so games on floppy disks. The later versions with a signature are on [HNM4 and UBB2 film (Cryo)](../c/cryo-hnm-4.md) and [HNM6 film (Cryo)](../c/cryo-hnm-6.md).

## How to recognise it

There is no signature. The file starts with the size of its first part, which has a palette. In version 0 the palette ends exactly at the end of this part. In version 1 a table of offsets follows it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures, without the sound. Films of version 1 often lie in archives and have to be taken out first |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/hnm.rs`

## Samples

None recorded yet.

## Original software

- [Dune, the CD](https://archive.org/details/Dune_CryoEng), Cryo, with files of June 1993, for DOS
- [Dune, French edition on disks](https://archive.org/details/Dune1992French), 1992, for DOS
- [MegaRace 1.01](https://archive.org/details/megarace-v1.01-1993-the-software-toolworks-cryo-interactive-cd), 1993, the CD, for DOS
- [Dragon Lore, disc 1](https://archive.org/details/dragon-lore-the-legend-begins-disc-1), with files of November 1994, for DOS

None of them was opened for this page. Which of these early games of Cryo have films of this kind was not checked.

## Related formats

None known.

## Technical specification

Numbers have 2 bytes, low byte first, if nothing else is said.

**First part:** its size with these 2 bytes, then the palette. In version 1 there follow offsets of 4 bytes, one for each frame and one for the end. They count from the end of the first part.

**Palette:** pieces of first colour (1), number of colours (1, 0 means 256) and the colours (red, green, blue from 0 to 63). Two bytes 0xFF are the end. In version 1 more bytes 0xFF can follow as filler.

**Frame, version 0:** size with these 2 bytes, then:

| Offset | Size | Meaning |
|---|---|---|
| 2 | 1 | lower 8 bits of the width |
| 3 | 1 | flags: 0x01 adds 256 to the width, 0x80 the pixels are packed in runs |
| 4 | 1 | height |
| 5 | 1 | mode |
| 6 | 2 | unpacked size |
| 8 | 4 | unknown |
| 12 | | LZ data |

If there is nothing after offset 12, the picture stays as it was. The unpacked data starts with the place on the screen, from the left (2) and from the top (2). The pixels follow.

**Frame, version 1:** size with these 2 bytes, then parts. A part that starts with two small letters has its size with this header (2) after them. `pl` is a palette as above. Other ones, such as sound, are skipped by the reader. The part that starts with other bytes is the picture and the last one: width (1), flags (1), height (1), mode (1), and the data. More flags are used here:

| Flag | Meaning |
|---|---|
| 0x01 | adds 256 to the width |
| 0x02 | the data is packed |
| 0x04 | packed data has no place on the screen; the picture starts at the top left |
| 0x80 | the pixels are packed in runs |

Without flag 0x02 the place on the screen (2 and 2) comes first and then the pixels. With it, the next 6 bytes tell the way of packing. Their sum, as one byte, is 0xAB or 0xAD.

*Sum 0xAB:* unpacked size (2), 0 (1), packed size with these 6 bytes (2), a byte that makes the sum right (1), then LZ data. The unpacked data starts with the place on the screen (2 and 2) if flag 0x04 isn't set.

*Sum 0xAD:* unpacked size, which is width × height (2), size of the list of colours (2), new flags (1), a byte that makes the sum right (1). If flag 0x04 isn't set in the new flags, the place on the screen follows (2 and 2). Then comes the packed list of colours, and then the lengths.

- The list is unpacked byte by byte. A byte below 0x80 is a colour, and 0x80 is added to it if the new flags have 0x40. Otherwise a number n of 4 bits is taken; copy (n >> 1) + 2 bytes from (byte − 0x80) × 2 + (n and 1) + 1 bytes back.
- The lengths are bits. Each pixel run takes one colour from the list and then a length:

| Bits | Length if the new flags have 0x80 | Length otherwise |
|---|---|---|
| 0 | 1 | 1 |
| 10 | long | 2 |
| 110 | 2 | 3 |
| 1110 | 3 | 4 |
| 1111 | 4 | long |

- For a long length a number n of 4 bits is taken. If it isn't 0, the length is n + 4, otherwise it is the next byte + 20.
- Bits come in numbers of 2 bytes, highest bit first, numbers of 4 bits in bytes, upper half first. Each is read from the place reached in the data at the moment it is needed. For the lengths both start afresh.

**LZ data:** bits come in numbers of 2 bytes, lowest bit first. They are read from the same place as the bytes when the old 16 bits are used up.

| Bits | Meaning |
|---|---|
| 1 | one plain byte follows |
| 00 and two bits a, b | copy a × 2 + b + 2 bytes from 256 − (next byte) bytes back |
| 01 | a number v of 2 bytes follows. Copy (v and 7) + 2 bytes from 8,192 − (v >> 3) bytes back. If v and 7 is 0, one more byte follows: 0 is the end, otherwise copy this byte + 2 bytes |

**Pixels** go row by row from the top. Without the flag for runs they are plain. In mode 0xFF colour 0 is transparent, otherwise all pixels are written. With the flag, each row has runs that end with the row:

| Byte | Meaning |
|---|---|
| 0x00–0x7F | byte + 1 plain pixels |
| 0x80–0xFF | the next colour 257 − byte times |

Here all pixels are written in mode 0xFE, and colour 0 is transparent in all other modes.

The reader shows 10 frames in a second.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
