---
id: zoetrope-rif
name: "Zoetrope RIF animation"
also_known_as: ["Zoetrope RIFF", "Live! RIF"]
kinds: ["animation"]
extensions: ["rif", "riff"]
mime_types: []
platforms: ["Amiga"]
developers: ["Jim Kent"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zoetropeAnimation"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Zoetrope RIF animation

Animations from Zoetrope, a program for the Amiga. The file names itself `RIFF` but is not the RIFF of Microsoft that WAV and AVI use. The AmigaOS wiki says that this RIFF is by Jim Kent and that method 5 of the Amiga ANIM format took its packing from it.

## How to recognise it

The first four bytes are `RIFF`. Width and height stand at offset 12 with the high byte first, so a picture of 320 × 200 has `01 40 00 C8` there. Each frame begins with `VRUN`. A RIFF file of Microsoft has a second name of four letters at offset 8, where this one has four zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Animator for DOS](https://github.com/AnimatorPro/Animator-DOS/blob/11529c6b46ad33f1a8c35e2f218780d5b6381cf0/src/CROP/READRIF.C) | reads files of 320 × 200 with up to five planes |
| [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/zoetropeAnimation/zoetropeAnimation.txt) | turns them into AVI. Its notes say that this converter was made with an AI tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Animator for DOS, source of the reader: [`READRIF.C`](https://github.com/AnimatorPro/Animator-DOS/blob/11529c6b46ad33f1a8c35e2f218780d5b6381cf0/src/CROP/READRIF.C), [`UNRIF.C`](https://github.com/AnimatorPro/Animator-DOS/blob/11529c6b46ad33f1a8c35e2f218780d5b6381cf0/src/CROP/UNRIF.C) and [`VCOMP.H`](https://github.com/AnimatorPro/Animator-DOS/blob/11529c6b46ad33f1a8c35e2f218780d5b6381cf0/src/CROP/VCOMP.H)
- [dexvert: notes on the format](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/zoetropeAnimation/zoetropeAnimation.txt), made with an AI tool from 30 files
- [Kostya's Boring Codec World: Another quick look at two Amiga formats](https://codecs.multimedia.cx/2024/04/another-quick-look-at-two-amiga-formats/)
- [AmigaOS wiki: ANIM IFF CEL Animations](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations), on Jim Kent's method

## Samples

None recorded yet.

## Original software

Not found. archive.org, Aminet and the web were searched for the program.

## Related formats

- [IFF ANIM](../i/iff-anim.md): its method 5 packs changes in the same way

## Technical specification

From the source of Animator, with the offsets of the frame table from dexvert's notes. Numbers have the high byte first.

**Header**, 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `RIFF` |
| 4 | 4 | size |
| 8 | 4 | x and y of the picture |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 2 | number of bit planes |
| 18 | 2 | Amiga view mode |
| 20 | 2 | number of frames |
| 22 | 2 | time for a frame, in screen ticks (1/60 second) |
| 24 | 2 | number of frames written. If it is not 0, Animator uses it in place of the number at 20 |
| 26 | 38 | reserved |

A table follows with 4 bytes for each frame. dexvert's notes say that they are offsets from the start of the file, and that one old file has only zeros there. Animator jumps over the table and reads the frames one after another.

**Frame:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `VRUN` |
| 4 | 4 | size of the rest of the frame |
| 8 | 12 | x, y, width, height, planes, view mode |
| 20 | 32 | for each of 8 planes: packing (2 bytes) and packed size (2 bytes) |
| 52 | 2 | time to hold the frame, in ticks |
| 54 | 2 | reserved |
| 56 | 64 | palette: 32 colours of 2 bytes, `0RGB` with 4 bits for each part |
| 120 | | the planes, one after another |

**Planes.** A plane has a bit for each pixel, rows from the top, the highest bit of a byte on the left. Plane 0 gives the lowest bit of the colour number.

**Packing.** 0 is a plain copy. 1 and 2 go down the picture in columns one byte wide: the first column from top to bottom, then the next one to its right. A column begins with a byte that tells how many steps it has. Each step begins with a byte *n*:

| Byte | Packing 1, whole picture | Packing 2, changes |
|---|---|---|
| highest bit set | copy the next *n* − 128 bytes | the same |
| 0 | | the next byte is a count, the one after it a value to repeat |
| 1–127 | repeat the next byte *n* times | go down *n* rows and leave them as they were |

In packing 2, all that is not written keeps the value from the frame before.

## Open questions and notes

- Kostya's article says that the player on a Zoetrope disk also deals with HAM pictures.
- dexvert's notes call the numbers at offset 8 and 18 reserved, because they were 0 in all its files.
- Which company sold the program, and when, was not found in a source that could be opened.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [`READRIF.C`](https://github.com/AnimatorPro/Animator-DOS/blob/11529c6b46ad33f1a8c35e2f218780d5b6381cf0/src/CROP/READRIF.C)
- [`UNRIF.C`](https://github.com/AnimatorPro/Animator-DOS/blob/11529c6b46ad33f1a8c35e2f218780d5b6381cf0/src/CROP/UNRIF.C)
- [`VCOMP.H`](https://github.com/AnimatorPro/Animator-DOS/blob/11529c6b46ad33f1a8c35e2f218780d5b6381cf0/src/CROP/VCOMP.H)
- [dexvert: notes on the format](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/zoetropeAnimation/zoetropeAnimation.txt)
- [Kostya's Boring Codec World: Another quick look at two Amiga formats](https://codecs.multimedia.cx/2024/04/another-quick-look-at-two-amiga-formats/)
- [AmigaOS wiki: ANIM IFF CEL Animations](https://wiki.amigaos.net/wiki/ANIM_IFF_CEL_Animations)
