---
id: animation-magic-ani
name: "Animation Magic ANI"
also_known_as: ["ANI"]
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["DOS"]
developers: ["Animation Magic"]
first_released: "<=1995"
date_basis: "sourced limit: the year of I.M. Meen, one of the two games that are named"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Animation Magic ANI

Films with sound in I.M. Meen and Chill Manor. Each frame is packed for itself with runs and has at most 128 colours.

## How to recognise it

The first bytes are `ANI ` with a space. At offset 8 stands `hdr `, also with a space.

## Versions and variants

| Version | Difference |
|---|---|
| 1 | no numbers for channels and bits of the sound: one channel with 8 bits |
| 2 | both numbers are there |

## What opens it

The two games play their own films. No other program is known.

## Documentation

- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=Animation_Magic_ANI)
- [Manual of I.M. Meen](https://archive.org/details/manual_202010), a scan; it is about the game

## Samples

- The CD of Chill Manor, linked below, has six films in its folder `ANIM`, such as `SSI.ANI` with 418,860 bytes. They were not opened

## Original software

- [I.M. Meen](https://archive.org/details/msdos_I.M._Meen_1995) (1995) for DOS, a copy of the CD
- [Chill Manor](https://archive.org/details/chill-manor) (1996) for DOS, the CD
- [Chill Manor, a demo](https://archive.org/details/CHILL_201407) (1996)

None of them was opened for this page.

## Related formats

- [I.M. Meen textures (IMG)](../i/im-meen-textures.md): pictures of the same game

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ANI ` |
| 4 | 4 | size of all data |
| 8 | 4 | `hdr ` |
| 12 | 4 | unknown, probably always 1 |
| 16 | 4 | version, 1 or 2 |
| 20 | 2 | frames in a second, usually 10 |
| 22 | 4 | samples in a second |

In version 2 the number of channels (2 bytes) and the bits of a sample, 8 or 16 (2 bytes), come next. Then for both, from offset 26 or 30:

| Offset, version 1 | Version 2 | Size | Meaning |
|---|---|---|---|
| 26 | 30 | 2 | width |
| 28 | 32 | 2 | height |
| 30 | 34 | 4 | number of frames |
| 34 | 38 | 4 | unknown |
| 38 | 42 | 4 | size of the sound of a frame. In version 1 samples divided by frames in a second |
| 42 | 46 | 4 | unknown |

After the header comes a number of 4 bytes for each frame: where it starts, counted from the end of the palette. The palette follows, built like a RIFF palette file of Windows.

**Frame:** size of the picture (4 bytes), picture, size of the sound (4 bytes), sound without packing.

**Picture.** A byte below 0x80 is a pixel. Of any other byte the lower 7 bits are the colour, and the next byte tells how many pixels get it. A 0 there means all pixels up to the end of the row. Colour 0 is always transparent.

## Open questions and notes

- This rests on one description. It doesn't say which row comes first.

## Sources

- Date: <https://en.wikipedia.org/wiki/I.M._Meen>
- [description](https://wiki.multimedia.cx/index.php?title=Animation_Magic_ANI)
