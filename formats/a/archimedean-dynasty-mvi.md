---
id: archimedean-dynasty-mvi
name: "MVI film (Archimedean Dynasty)"
also_known_as: ["Schleichfahrt film"]
kinds: ["animation"]
extensions: ["mvi"]
mime_types: []
platforms: ["DOS"]
developers: ["Massive Development"]
first_released: "<=1996"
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

# MVI film (Archimedean Dynasty)

Films with 256 colours from the submarine game Archimedean Dynasty (1996, in German Schleichfahrt). Changed pixels are stored with a mask, and everything is packed with LZW. A list at the start says what comes when.

## How to recognise it

The first number is 1. There is no other signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ad_mvi.rs`

## Samples

None recorded yet.

## Original software

- [Archimedean Dynasty](https://archive.org/details/msdos_Archimedean_Dynasty_1996), 1996, for DOS
- [Archimedean Dynasty, prototype of 16 October 1996](https://archive.org/details/ArchimedeanDynasty19961016), for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 1 |
| 0x04 | 4 | unknown |
| 0x08 | 4 | width. The reader uses 320 if it finds 640 here, and says that it doesn't know why |
| 0x0C | 4 | height |
| 0x10 | 4 | number of parts in the list |
| 0x14 | 8 | two unknown numbers, the second perhaps always 0x3D |
| 0x1C | 4 | frames in a second |
| 0x20 | 4 | not 0 if there is sound |
| 0x24 | 4 | sound channels, 0 to 2 |
| 0x28 | 4 | samples in a second |
| 0x2C | 4 | bits of a sample, 0 or 8 |
| 0x30 | 16 each | the list of parts |

An entry of the list has the kind (1 to 5), an unknown number, the size, and the offset of the part. The offsets count from the next multiple of 2048 after the list.

| Kind | Part |
|---|---|
| 1 | whole frame |
| 2 | changed pixels |
| 3 | sound of one second, for one channel or the left one |
| 4 | sound of one second for the right channel |
| 5 | palette, 768 bytes (red, green, blue up to 255). More bytes can follow |

Samples have 8 bits with a sign.

**Whole frame:** packed size, size after unpacking, and the packed pixels.

**Changed pixels:** four numbers: size of the colours in the file, size of the colours after unpacking, size of the mask in the file, size of the mask after unpacking. Then come the colours and the mask. If one of them is smaller in the file than after unpacking, it is packed, and the packed data begin after 8 more bytes. Otherwise it is plain. The mask has a bit for each pixel, the highest bit first. 1 means that the pixel gets the next colour. If the colours have the size 0 after unpacking, nothing changes.

**LZW.** Codes are read from the highest bit of a byte down and start with 9 bits. The numbers in the file are shifted against the usual ones:

| Code | Meaning |
|---|---|
| 0 | codes get one bit longer. The rest of the current byte is skipped |
| 1 | start again with an empty table and 9 bits. No bits are skipped |
| 2 | end |
| 3 to 258 | the byte code − 3 |
| 259 and up | entries of the table |

The first entry that is made gets the number 259. Codes don't get longer by themselves, only through code 0. As long as that hasn't come, no entries beyond the current length are made (511 with 9 bits). A code equal to the next free entry means the last string and its first byte once more. The code after the start and after code 1 is always a plain byte.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Archimedean_Dynasty>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
