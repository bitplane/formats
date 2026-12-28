---
id: soul-hunt-vid
name: "VID video (Soul Hunt)"
also_known_as: ["Surface Tension video", "DV"]
kinds: ["animation"]
extensions: ["vid"]
mime_types: []
platforms: ["DOS"]
developers: ["Compro Games"]
first_released: "<=1996"
date_basis: "sourced limit: the dates of the films in the demo of Surface Tension, 1996"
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

# VID video (Soul Hunt)

Films of the games Soul Hunt and Surface Tension. Pictures and sound have entries of their own in a table at the start.

## How to recognise it

The file starts with the bytes 44 56 00 00, `DV` and two zeros.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it. It can't read files of version 3, which are packed with JPEG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/soulhunt.rs`: a reader

## Samples

- [Surface Tension, demo](https://archive.org/details/STDEMO): `STDEMO-CD.rar` has `CALIB.VID`, `CAR.VID` and `CREDITSC.VID` in the folder `MENUS`
- [Surface Tension](https://archive.org/details/msdos_Surface_Tension_1996): `SurfaceT/ST/AST.TC/AST1.VID`, `SurfaceT/ST/IO.TC/IO1.VID` and others

## Original software

- [Surface Tension, demo](https://archive.org/details/STDEMO) (Compro Games, 1996, DOS)
- [Surface Tension](https://archive.org/details/msdos_Surface_Tension_1996) (1996, DOS)
- [Surface Tension, in German](https://archive.org/details/surface-tension-deutsch) (DOS)

None of them was opened for this page. A copy of Soul Hunt was not found on archive.org. The [disc of Computer Life, October 1995](https://archive.org/details/computer-life-199510) has only pictures of it, in the folder `COMPRO/SOULHUNT`.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DV`, 0, 0 |
| 4 | 4 | number of entries n |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | version. 3 = pictures are packed with JPEG |
| 16 | 4 | frames in a second |
| 20 | 4 | samples in a second, 0 = no sound |
| 24 | 2 | bits of a sample, 8 |
| 26 | 2 | channels |
| 28 | 2 | the film is repeated |
| 30 | 2 | unknown |
| 32 | 2 | not 0: a palette follows the table |
| 34 | 2 | not 0: the data start at a multiple of 2048 |
| 36 | 2 | not 0: the sound is packed |
| 38 | 2 | unknown |
| 40 | 8n | entries: kind and size (4 bytes each) |

After the table come, if there are any, the palette (768 bytes, red, green, blue up to 63) and 16 numbers of 4 bytes with a sign, which belong to packed sound. Then the data of the entries follow one another.

| Kind | Data |
|---|---|
| 0 | picture |
| 1 | sound |
| 2 | palette of 768 bytes, then picture |

**Picture.** The steps go through the last picture without regard to rows. What is left at the end stays as it was:

| Byte | Meaning |
|---|---|
| 0x00 | nothing |
| 0x01–0x3F | this many plain pixels follow |
| 0x40–0x7F | byte − 0x40 pixels get the colour that follows |
| 0x80–0xFF | byte − 0x80 pixels stay as they were |

**Packed sound.** The last sample is kept from entry to entry. The lower half of a byte is looked at first:

- It isn't 15: the number at this place of the 16 numbers is added to the last sample, which gives a sample. Then the same is done with the upper half; but if that is 15, the next byte is a plain sample.
- It is 15 and the upper half is below 8: the next byte is a plain sample.
- It is 15 and the upper half is 8 or more: a run. Its length is ((upper half − 8) × 256 + next byte) × 2, and the last sample is repeated.

Samples are cut to 0 to 255 when they are written, but the running sum isn't.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [Surface Tension, demo, on archive.org](https://archive.org/details/STDEMO): maker
