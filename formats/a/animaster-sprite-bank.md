---
id: animaster-sprite-bank
name: "Animaster sprite bank (ASB)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["asb"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Homegrown Arts"]
first_released: "<=1991"
date_basis: "sourced limit: a magazine with the program on its disk"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification"]
---

# Animaster sprite bank (ASB)

Frames of a moving figure, made with the program Animaster by Homegrown Arts for the Atari ST. They are for its low resolution with 16 colours.

## How to recognise it

There is no mark. The first number is the number of frames less 1, and the second the size of a frame. The number of planes at the start of each frame is always 4, so it is at 42.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Animaster (Atari ST, closed) | the program itself |

No other reader was found.

## Documentation

- [Description on the Atari-Forum wiki](https://temlib.org/AtariForumWiki/index.php?title=Animaster_Sprite_Bank_file_format&action=raw)
- [ST Format](https://archive.org/details/stformat18jan91), numbers 21 to 37 and others in one collection. Number 21 (April 1991) shows from page 32 how to use the demo version. Number 37 (August 1992) describes the complete program, with examples in GFA Basic that use its files

## Samples

- [Cover disks of ST Format 37](https://archive.org/details/st-format-37-cover-disks-august-1992): `SPIN.ASB` on the disk "Animaster & STOS"

## Original software

- [Cover disk of ST Format 21](https://archive.org/details/st-format-21-april-1991-cover-disk) (April 1991): the demo version, made for the magazine
- [Cover disks of ST Format 37](https://archive.org/details/st-format-37-cover-disks-august-1992) (August 1992): the complete program, on the disk "Animaster & STOS"

The magazine names a later version 3.4, which was sold through the GFA User Group.

None of them was opened for this page.

## Related formats

- [DEGAS image](../d/degas-image.md): has the same kind of pixels

## Technical specification

Numbers have 2 bytes and the high byte first, unless said otherwise.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of frames less 1 |
| 2 | 2 | size of a frame in bytes, with its header of 6 bytes |
| 4 | 1 | largest width in pixels |
| 5 | 1 | largest height in pixels |
| 6 | 32 | palette: 16 colours of the Atari ST |
| 38 | | frames |

A frame is its width less 1, its height less 1, the number of planes (4) and the pixels as they are in the memory of the screen: for each 16 pixels four numbers of 2 bytes, one for each plane.

## Open questions and notes

- The page rests on one short description. It doesn't say what fills the rest of a frame that is smaller than the largest one.

## Sources

- Date and maker: [ST Format](https://archive.org/details/stformat18jan91), number 21, April 1991, page 32
- [ST Format](https://archive.org/details/stformat18jan91), number 37, August 1992
- [Cover disks of ST Format 37](https://archive.org/details/st-format-37-cover-disks-august-1992): list of the files
- [Description on the Atari-Forum wiki](https://temlib.org/AtariForumWiki/index.php?title=Animaster_Sprite_Bank_file_format&action=raw)
