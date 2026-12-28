---
id: cryo-hnm-4
name: "HNM4 and UBB2 film (Cryo)"
also_known_as: ["HNM5", "UBB"]
kinds: ["video"]
extensions: ["hnm", "ubb"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Cryo Interactive"]
first_released: "<=1995"
date_basis: "sourced limit: the date of the data file on the CD of Lost Eden, a game with HNM4 films"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# HNM4 and UBB2 film (Cryo)

Films with 256 colours and sound from the games of Cryo. HNM4 is in Lost Eden and Versailles 1685, UBB2 (also called HNM5) in MegaRace 2 and in the trial version of Atlantis. A frame is made of copies from other places of the same and the last picture. Older files are on [HNM film, first versions (Cryo)](../c/cryo-hnm-1.md), the version in true colour is on [HNM6 film (Cryo)](../c/cryo-hnm-6.md).

## How to recognise it

The file starts with the letters `HNM4` or `UBB2`. There are also UBB files without this header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) with its [HNM reader](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/hnm_decoder.cpp) | plays the films |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures, but not UBB files without a header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM: video/hnm_decoder.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/hnm_decoder.cpp)
- [ScummVM: image/codecs/hlz.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/hlz.cpp) (the LZ packing)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/hnm.rs`

## Samples

- [Versailles 1685](https://archive.org/details/Versailles_1685_CRYO_1996): `DATAS_V/ANIMACTI/LEVEL1/1GAMEOVE.HNM` and `10D2_1.HNM` of 4 November 1996 (not opened)
- [MegaRace 2, demo](https://archive.org/details/MEGARACE): `BOYLE/BOYLE26.UBB` of 26 January 1996 and `TRACK1/TIBET.UBB` of 13 February 1996 in `MEGARACE.rar` (not opened)
- [MegaRace 2](https://archive.org/details/Megarace_2_1997_Mindscape): `BOYLE/BOYLE01.UBB` of 21 July 1996 on the first disc (not opened)
- [Atlantis, demo](https://archive.org/details/ATLANTIS_201610): `ATLANTIS.UBB` of 10 December 1996 (not opened)

## Original software

- [Lost Eden](https://archive.org/details/Lost_Eden_1995_Virgin_M3_), Cryo and Virgin, the CD, with files of March 1995, for DOS; the films are inside `EDEN.DAT`
- [Versailles 1685](https://archive.org/details/Versailles_1685_CRYO_1996), Cryo, two CDs with files of November 1996
- [MegaRace 2](https://archive.org/details/Megarace_2_1997_Mindscape), Mindscape, for DOS
- [MegaRace 2, demo](https://archive.org/details/MEGARACE), 1996
- [Atlantis: The Lost Tales, demo](https://archive.org/details/ATLANTIS_201610), with files of December 1996

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `HNM4` or `UBB2` |
| 4 | 4 | unknown |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | size of the file |
| 16 | 4 | number of frames |
| 20 | 4 | offset of a table |
| 24 | 2 | bits of the sound: 16 in HNM4, 0 in UBB2 |
| 26 | 2 | kind of the sound, 2. Some files without sound have the same number |
| 28 | 4 | size of a picture in memory |
| 32 | 16 | unknown |
| 48 | 16 | copyright text |
| 64 | | frames |

**Frame:** its size with these 4 bytes (3), a byte the readers don't use, then chunks. Each chunk has its size with this header (3), flags A (1), two letters, flags B (2) and the data.

| Letters | Data |
|---|---|
| `PL` | palette: pieces of first colour (1), number of colours (1, 0 means 256) and the colours (red, green, blue from 0 to 63). Two bytes 0xFF are the end |
| `IZ` | HNM4: a full picture. 4 bytes that aren't needed (width, height, mode), then LZ data |
| `IU` | HNM4: changes. Bit 0 of flags B tells between two kinds |
| `IV` | UBB2: picture |
| `SD` | sound |
| `DD` | table for the sound |

**Two pictures** are kept. Before `IU` and `IV` they change places; the new picture is then written over the one before the last. After `IZ` both are the same.

**LZ data:** bits come in numbers of 4 bytes, highest bit first. They are read from the same place as the bytes when the old 32 bits are used up.

| Bits | Meaning |
|---|---|
| 1 | one plain byte follows |
| 00 and two bits a, b | copy a × 2 + b + 2 bytes from 256 − (next byte) bytes back |
| 01 | a number v of 2 bytes follows. Copy (v and 7) + 2 bytes from 8,192 − (v >> 3) bytes back. If v and 7 is 0, one more byte follows: 0 is the end, otherwise copy this byte + 2 bytes |

**`IU` without bit 0.** The picture in memory has another order than the screen: the first 2 × width bytes belong to the two top rows, by turns one pixel of the upper and one of the lower row, and so on. The orders write to it from the start on. The lower 5 bits of a byte are a number n, the upper 3 bits are flags. If n is 0:

| Byte | Meaning |
|---|---|
| 0x00 | two plain bytes |
| 0x20 | skip 2 × (next byte) |
| 0x40 | skip 2 × (next 2 bytes) |
| 0x60 | 2 × (next byte) times the byte after it |
| 0x80 and above | end |

If n isn't 0, n pairs of bytes are copied. A number v of 2 bytes follows. The source starts at the present place + (v without bit 0) − 32,768.

| Flag | Meaning |
|---|---|
| 0x20 | copy from the last picture, otherwise from the new one |
| 0x40 | the pair is the byte (source − 2 × width + 1) and the byte (source), otherwise (source) and (source + 1) |
| 0x80 | after each pair the source goes back by 2, otherwise forward by 2 |
| bit 0 of v | the two bytes of a pair change places |

**`IU` with bit 0** (large pictures). The picture has the order of the screen, and the orders write two rows at a time. The lower 6 bits of a byte are a number n. If n is 0:

| Byte | Meaning |
|---|---|
| 0x00 | skip (next byte) pixels |
| 0x40 | two bytes: a pixel of the upper row and the one below it |
| 0x80 | skip one row (width) |
| 0xC0 | end |

If n isn't 0, n pixels of the upper row and the n pixels below them are copied. A number v of 2 bytes follows. The source starts at the present place + v, and 65,536 is taken away if the byte has 0x80. It is in the last picture if the byte has 0x40, otherwise in the new one.

**`IV`.** The picture is unpacked in strips with 2, 3 or 4 rows, from left to right. In a strip each order fills the next columns.

| Byte | Meaning |
|---|---|
| 0xE0, 0x00 | n (1), colour (1): n + 1 columns get this colour |
| 0xE0, 0x01 | end |
| 0xE0, 0x02–0x2F | a new strip with this mode begins below the last one |
| 0x20 | n (1): n + 1 columns stay the same as in the last picture |
| 0x60 | one column of plain pixels, from top to bottom |
| 0xA0 | n (1): n + 2 columns of plain pixels, each from top to bottom |
| other | copy: the lower 5 bits tell the width, the upper 3 bits how the source is turned |

The mode of the strip tells the number of rows and how the source of a copy is stored. "2 bytes − 32,768" is an offset in bytes from the present place. Otherwise one byte has the column in its lower bits and the row in its upper bits, and a fixed column and row are added:

| Mode | Rows | Source in | Stored as | Column, row added |
|---|---|---|---|---|
| 2, 3, 4 | 2, 3, 4 | last picture | 2 bytes − 32,768 | |
| 5, 6, 7 | 2, 3, 4 | last picture | 4 + 4 bits | −8, −8 |
| 8–15 | 2 | last picture | 4 + 4 bits | see below |
| 16–23 | 3 | last picture | 4 + 4 bits | see below |
| 24–31 | 4 | last picture | 4 + 4 bits | see below |
| 32, 40 | 2, 3 | new picture | 2 bytes − 65,536 | |
| 33, 41 | 2, 3 | new picture | 5 + 3 bits | −16, −8 |
| 34, 42 | 2, 3 | new picture | 4 + 4 bits | −8, −16 |
| 35, 43 | 2, 3 | new picture | 4 + 4 bits | −24, −16 |
| 36, 44 | 2, 3 | new picture | 4 + 4 bits | 8, −16 |
| 37, 45 | 2, 3 | new picture | 3 + 5 bits | −4, −32 |
| 38, 46 | 2, 3 | new picture | 3 + 5 bits | −12, −32 |
| 39, 47 | 2, 3 | new picture | 3 + 5 bits | 4, −32 |

In modes 8 to 31 the lower 3 bits of the mode pick what is added: 0 (−2, −8), 1 (−14, −8), 2 (−8, −2), 3 (−8, −14), 4 (−2, −2), 5 (−14, −2), 6 (−2, −14), 7 (−14, −14).

Width of a copy for the lower 5 bits from 0 to 31:

| Rows | Widths |
|---|---|
| 2 | 1 to 16, then 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 44, 48, 52, 56 |
| 3 | 1 to 20, then 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44 |
| 4 | 1 to 26, then 28, 30, 32, 34, 36, 38 |

The upper 3 bits say how the source goes on from its first pixel:

| Value | Next column of the copy | Next row of the copy |
|---|---|---|
| 0 | one to the right | one down |
| 1 | one to the left | one down |
| 2 | one to the right | one up |
| 3 | one to the left | one up |
| 4 | one down | one to the right |
| 5 | one up | one to the right |
| 6 | one down | one to the left |
| 7 | one up | one to the left |

**Sound.** 22,050 Hz, 16 bits, one or two channels. Each byte of `SD` picks one of 256 numbers with sign from a table, which is added to the last sample; with two channels left and right take turns. The table (512 bytes) is in `DD`, or at the start of the first `SD`. Nothing in the header tells the number of channels. ScummVM takes two if the first chunk has more than 3,166 bytes. Some films have plain sound instead: their first `SD` has a WAV file with its header.

ScummVM shows a picture every 80 ms if there is no sound. With sound, the samples of a frame tell how long it lasts.

## Open questions and notes

- The readers tell the two kinds of `IU` apart in different ways: ScummVM by the flag, NihAV Game Tool by a width above 320.
- NihAV Game Tool reads a palette with colours up to 255 if flags A have 0x80. ScummVM doesn't know this.
- NihAV Game Tool puts out the numbers of the sound table without adding them up. That looks like a slip.

## Sources

- Date: the list of files of [Lost Eden](https://archive.org/details/Lost_Eden_1995_Virgin_M3_) (14 March 1995); year of MegaRace 2: <https://en.wikipedia.org/wiki/MegaRace_2>
- [ScummVM: video/hnm_decoder.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/hnm_decoder.cpp)
- [ScummVM: image/codecs/hlz.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/image/codecs/hlz.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
