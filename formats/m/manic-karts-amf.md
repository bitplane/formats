---
id: manic-karts-amf
name: "AMF animation (Manic Karts)"
also_known_as: []
kinds: ["animation"]
extensions: ["amf"]
mime_types: []
platforms: ["DOS"]
developers: ["Manic Media Productions"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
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

# AMF animation (Manic Karts)

Animations with 256 colours from the racing game Manic Karts (1995), with or without sound. The game City in Trouble Year 2000 uses them too, says the reader's list of formats. A frame holds only the changes to the one before, as runs.

## How to recognise it

There is no signature. The number at offset 6 is 2, and the byte at offset 8 is 0x3D, 0x3E or 0x3F.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/amf.rs` and `FORMATS.md`

## Samples

- [Manic Karts, demo](https://archive.org/details/KART_ZIP): `KART.ZIP` has `INTRO.AMF` and `MANIC.AMF`

## Original software

- [Manic Karts, demo](https://archive.org/details/KART_ZIP) (1995, DOS)
- [Manic Karts](https://archive.org/details/manic-karts-pc-virgin-interactive) (Virgin Interactive, November 1995, DOS)
- [Manic Karts, Sold Out edition](https://archive.org/details/so-mkarts) (1999)

None of them was opened for this page.

## Related formats

- [Amiga Metafile](../a/amiga-metafile.md): another format with the ending `.amf`

## Technical specification

Numbers have 2 bytes, low byte first. The header is the number of frames, the width (320 at most), the height (200 at most) and the number 2. From offset 8 on there are parts with a kind (1 byte), the size of the data and the data:

| Kind | Meaning |
|---|---|
| 0x3D | sound: 6 unknown bytes, then samples with 8 bits and no sign, one channel, 11,025 a second. If the video has sound, this is the kind of the first part |
| 0x3E | palette: the first colour that changes (1 byte), then red, green and blue from 0 to 63 for each |
| 0x3F | a frame |

**Frame:** the runs go over the picture from left to right and from top to bottom:

| Byte | Meaning |
|---|---|
| 0x00 to 0x1F | leave this many pixels as they are |
| 0x20 | leave a long run as it is; the length follows |
| 0x21 to 0x3E | repeat the next byte (value − 0x1F) times |
| 0x3F | a long run of one colour: the length follows, then the colour |
| 0x40 to 0xFF | one pixel with this colour |

A long length is 32 plus the sum of the bytes that follow. A byte of 0xFF means that another one comes.

## Open questions and notes

- A single pixel with a colour below 0x40 can't be stored on its own, only in a run of two or more.
- The reader shows 12.5 frames a second. The file has no field for the speed that the reader knows of.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Manic_Karts>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
