---
id: avalanche-avd
name: "Avalanche pictures (AVD)"
also_known_as: ["Trippancy sprite", "Chunk-type AVD"]
kinds: ["game graphics, sprite or bitmap font", "animation", "raster"]
extensions: ["avd", "fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Thorsoft"]
first_released: "<=1995"
date_basis: "sourced limit: the years in the notice of the game's source code"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Avalanche pictures (AVD)

The picture files of the DOS adventure game Lord Avalot d'Argent (1994-1995), called Avalanche by its makers. The ending `.avd` stands for several kinds of file: moving figures, backgrounds, small changes to a background, and pictures for the borders and menus. All use the 16 colours of EGA. The authors have published the source code of the game, so the layout comes from them.

## How to recognise it

| File | First bytes |
|---|---|
| `sprite0.avd` and so on | `Sprite*.AVD  ...  data file for Trippancy Five`, and 30 01 75 B1 (hexadecimal) at offset 177 |
| `chunk1.avd` and so on | `Chunk-type AVD file, for an Avvy game.`, then 1A B1 30 01 75 B1 |
| `spooky.avd` | `Spooky file! Nearly a Chunk... (c) MT.`, then 1A B1 30 01 75 B1 |
| `nim.avd` | `Datafile for Avalot, copyright (c) 1992.`, then 1A |
| the others | known by their names and sizes |

## Versions and variants

| File | Content |
|---|---|
| `sprite*.avd` | a figure in all its steps |
| `place*.avd` | the background of a room |
| `chunk*.avd` | parts of a room that change |
| `digit.avd`, `mice.avd`, `thinks.avd`, `folk.avd`, `useful.avd`, `buttons.avd`, `notts.avd` | pictures of the "BGI" kind at fixed places |
| `mainmenu.avd`, `finale.avd`, `shoot1.avd` | whole pictures of the "EGA" kind, without a header: 640 × 59, 640 × 200 and 320 × 200 pixels |
| `ttmenu.avd` | one whole picture like that of a `place*.avd` |
| `menu.avd`, `nim.avd`, `nimstone.avd` | pictures of the main menu and of the game Nim inside the game |
| `spooky.avd` | parts of the scene with the ghost |
| `also*.avd` | no picture: lines and fields of a room |

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Source code of the game by its authors: [`trip5.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/trip5.pas) (reads figures), [`newsprit.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/newsprit.pas) (writes them), [`celer.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/celer.pas) (reads chunks), [`chunkxf2.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/chunkxf2.pas) (writes them), [`lucerna.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/lucerna.pas) (backgrounds and small pictures), [`nim.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/nim.pas), [`avmenu.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/avmenu.pas) and [`xfghost.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/xfghost.pas) (the last pictures below)
- ScummVM: [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/avalanche/animation.cpp), [`background.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/avalanche/background.cpp), [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/avalanche/graphics.cpp)

## Samples

- [The authors' source](https://github.com/marnanel/avalot/tree/0e047b0ec2b97a8423e13f2b114a198f645bb00f/dist): the folder `dist` holds the `.AVD` files of the game, such as `ABOUT.AVD` and `ALSO1.AVD` (not opened)
- [Lord Avalot d'Argent](https://archive.org/details/LordAvalotDArgent_1020): the same kind of files in `avalot.zip` (not opened)

## Original software

- [Lord Avalot d'Argent](https://archive.org/details/LordAvalotDArgent_1020), 1995, for DOS
- [Lord Avalot d'Argent](https://archive.org/details/msdos_Lord_Avalot_1994), 1994, for DOS
- [The game in the source of its authors](https://github.com/marnanel/avalot/tree/0e047b0ec2b97a8423e13f2b114a198f645bb00f/dist), with `AVALOT.EXE`

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. In every picture byte the highest bit is the leftmost pixel. There are two ways to store a picture:

- **BGI**, as the function `getimage` of Turbo Pascal makes it: width less 1 (2 bytes), height less 1 (2 bytes), then the rows from the top. Every row has four planes, one after the other, and the first is the one with value 8, then 4, 2 and 1. A plane of a row takes (width + 7) / 8 bytes, rounded down. The size in memory has 2 more bytes at the end.
- **EGA**: the whole plane with value 1, then those with 2, 4 and 8. Width and height come from somewhere else.

**Figures (`sprite*.avd`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 177 | text, with an end mark (0x1A) in it |
| 177 | 4 | 30 01 75 B1 |
| 181 | 2 | size of the record that follows |
| 183 | 13 | name: a length and 12 letters |
| 196 | 17 | comment: a length and 16 letters |
| 213 | 1 | number of pictures |
| 214 | 1 | width less 1 |
| 215 | 1 | height less 1 |
| 216 | 1 | number of steps in a walk |
| 217 | 2 | size of one picture in memory: this is 6 more than the bytes in the file |
| 219 | 1 | colour of the text in a speech bubble |
| 220 | 1 | colour of the bubble |
| 221 | 1 | number of the person |
| 222 | | the pictures |

Every picture has a mask and then the colours. The mask has one bit for a pixel: 1 keeps the background and 0 makes it black. The colours are in the BGI way but without the four bytes of width and height. The game combines them with the background by exclusive or.

The steps for walking up come first, then right, down and left.

**Backgrounds (`place*.avd`):** the name of the room is in the 30 bytes from 146. At 177 begins an EGA picture of 640 × 151 pixels: four planes of 12080 bytes. The game shows it from row 10 of the screen.

**Chunks (`chunk*.avd`):** the header has 44 bytes. The number of chunks is at 44 (1 byte), and from 45 there are 4 bytes for each with its place in the file. A chunk has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 = EGA, 1 = BGI |
| 1 | 2 | x, in steps of 8 pixels |
| 3 | 2 | y |
| 5 | 2 | width, in steps of 8 pixels |
| 7 | 2 | height less 1 |
| 9 | 4 | size of the picture |
| 13 | 1 | 1 = take the picture from the background; nothing follows |
| 14 | 1 | 1 = keep it in memory |
| 15 | | the picture |

**Small pictures**, all of the BGI kind:

| File | Place |
|---|---|
| `digit.avd` | 10 digits of 134 bytes each, then 9 pictures of 126 bytes |
| `mice.avd` | from 134: for each mouse arrow a mask and a picture, 134 bytes each |
| `thinks.avd`, `folk.avd` | from 65: 966 bytes each |
| `useful.avd` | one picture at 40 |
| `buttons.avd` | 930 bytes each |
| `notts.avd` | 99 pictures, each with its size in 2 bytes in front |

**`spooky.avd`:** after a header of 44 bytes the parts follow each other, without a table. Each has the first 13 bytes of a chunk's head and then its picture. The first byte may have three more values:

| Value | Picture |
|---|---|
| 2 | none; the part is taken from the background |
| 3 | as EGA, but only the planes with value 4 and 8 |
| 4 | as EGA, but only the plane with value 8 |

In this file x and the width are in pixels. The size at 9 is only filled in for BGI pictures.

**`nim.avd`:** from offset 41 there are four pictures of 56 × 23 pixels and one of 240 × 37. Each row has four planes, one after the other, but in the order 1, 2, 4, 8.

**`menu.avd`:** no header. For each plane, in the order 1, 2, 4, 8, there are 197 rows of 72 pixels (9 bytes) and then 33 rows of 8 pixels (1 byte). The game draws the second picture six times, one below the other.

**`nimstone.avd`:** a BGI picture of 640 × 76 pixels at 85. **`ttmenu.avd`:** an EGA picture of 640 × 151 pixels at 177.

**Fonts:** `avalot.fnt` and `avitalic.fnt` have no header. They are 256 letters of 16 bytes, one byte for a row of 8 pixels.

## Open questions and notes

- ScummVM takes the numbers for width and height of a figure without adding 1, so it leaves out the last column and the last row that the game itself draws.
- ScummVM reads every chunk in the EGA way and ignores the byte for BGI.
- For the width of a row of a figure, both readers divide the number at 214 by 8 and round up, without adding the 1. The two ways give a different result if the number can be divided by 8.
- `newsprit.pas` puts 50 bytes of text after the last picture. No reader looks at it.

## Sources

- Date and maker: [`README.txt`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/README.txt), and the text in [`newsprit.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/newsprit.pas)
- [`gyro.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/gyro.pas), [`dialogs.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/avalanche/dialogs.cpp), [`avalot.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/avalanche/avalot.cpp)
- [`trip5.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/trip5.pas)
- [`celer.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/celer.pas)
- [`chunkxf2.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/chunkxf2.pas)
- [`lucerna.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/lucerna.pas)
- [`nim.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/nim.pas), [`nimdraw.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/nimdraw.pas), [`avmenu.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/avmenu.pas), [`xfghost.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/xfghost.pas), [`ttmenuxf.pas`](https://github.com/marnanel/avalot/blob/0e047b0ec2b97a8423e13f2b114a198f645bb00f/avalot/ttmenuxf.pas)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/avalanche/animation.cpp)
- [`background.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/avalanche/background.cpp)
- [`graphics.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/avalanche/graphics.cpp)
