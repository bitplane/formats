---
id: symbian-series-60-theme
name: "Symbian Series 60 theme (SKN)"
also_known_as: ["S60 skin", "Series 60 skin descriptor"]
kinds: ["raster", "vector", "document, catalogue or container"]
extensions: ["skn"]
mime_types: []
platforms: ["Symbian"]
developers: ["Nokia"]
first_released: "<=2003"
date_basis: "sourced limit: the oldest copyright year in the released source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Symbian Series 60 theme (SKN)

The look of Nokia's Series 60 phones: background pictures, frames, icons, colours and sounds. A theme is several files. The `.skn` file is a list that says which picture is used for which part of the screen. The pictures are in one MBM file and, in later themes, one MIF file with vector icons. An installer package (`.sis` or `.sisx`) carries them all to the phone.

## How to recognise it

The file has no fixed mark. The first four bytes are the length of the file, the next two are 0 and the two after them are 1. The last byte is `F5`.

## Versions and variants

- Normal themes hold bitmaps only, in an MBM file.
- Scalable themes (type 128) use an MBM and an MIF file, can have vector pictures, and can describe pictures as a chain of effects.
- Blocks for later releases of the system (2.6, 2.7, 2.8, 3.0 and others) are kept apart, so that an older phone skips them.
- The text source of a theme (`.txt`) is made into the binary form by Nokia's compiler.

## What opens it

Nothing found.

## Documentation

- [`AknsSrvDescriptorFileLayout.h`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/srvinc/AknsSrvDescriptorFileLayout.h): Nokia's list of the blocks and offsets
- [`SDCBinOutput.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCBinOutput.cpp): the part of Nokia's compiler that writes the file
- [`AknsSrvChunkMaintainer.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/srvsrc/AknsSrvChunkMaintainer.cpp): the part of the phone's system that reads it
- [`SDCReader.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCReader.cpp): reads the text source
- [`SDCMBMOutput.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCMBMOutput.cpp) and [`SDCPkgOutput.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCPkgOutput.cpp): the lists for the picture files and for the installer
- [`SDCData.h`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcinc/SDCData.h): the values of the flags

## Samples

Two themes in the source of the system, each compiled and as text:

- [haze.skn](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkinContent/srcdata/haze/haze.skn) (103,627 bytes) and [haze.txt](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkinContent/srcdata/haze/haze.txt)
- [jing.skn](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkinContent/srcdata/jing/jing.skn) (98,051 bytes) and [jing.txt](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkinContent/srcdata/jing/jing.txt)

## Original software

- AknSkinDescCompiler, Nokia's compiler. Its source is in the repository above.
- [Carbide.ui](https://github.com/SymbianSource/oss.FCL.sftools.dev.ui/tree/969ab3746bd3d8356ef26d62e850479c041712b2), Nokia's theme editor for the PC, which runs that compiler.
- [Carbide.ui Theme Edition 3.4](https://archive.org/details/carbide.ui-theme-34) (2008), the installer for Windows
- Nokia's development kits for [S60 3rd Edition](https://archive.org/details/S603rdSDKV1.0) (2006) and [Symbian^3](https://archive.org/details/symbian-3-9.5-sdk-v-1.0-en)

## Related formats

- [EPOC MBM](../e/epoc-mbm.md): the bitmaps
- [Symbian MIF icons](../s/symbian-mif-icons.md): the vector icons
- [Nokia Series 40 theme (NTH)](../n/nokia-series-40-theme.md): the themes of Nokia's simpler phones
- [UIQ theme (UTZ)](../u/uiq-theme.md): the themes of the other Symbian surface

## Technical specification

All numbers have the low byte first. Text is UTF-16, and lengths of text count characters.

**Blocks.** The file is one block with other blocks inside. Each block starts with the same 8 bytes and ends with the byte F5h.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the block, with this head and the end byte |
| 4 | 2 | type |
| 6 | 2 | version of the block |

**Block 0, the whole file:**

| Offset | Size | Meaning |
|---|---|---|
| 8 | 4 + 4 | number of the theme, two parts. The second is 0 for an official number |
| 16 | 4 | 0 |
| 20 | 2 | type of the theme: 0 normal, 1 part of the system, 128 scalable |
| 22 | 4 + 4 | number of the colour scheme |
| 30 | 1 | 1 = copying is not allowed |
| 31 | 1 | content flags; 1 if a theme that isn't scalable has icons for programs |
| 32 | 6 | reserved |
| 38 | 4 | number of blocks that follow |
| 42 | | the blocks |

**Blocks for the pictures.** Each picture has a two-part number, major and minor (4 bytes each), that says what it is used for. It stands at offset 8 and 12 of the block.

| Type | Meaning | From offset 16 on |
|---|---|---|
| 4 | picture | number of the picture file (4), number of the picture in it (4), number of the mask (4), then an attribute block. Picture numbers from 16384 on mean the MIF file |
| 5 | colours | count (1), then for each a number (2) and the colour as red, green, blue, 0. Then an attribute block |
| 6 | group of pictures, for frames and for icon sizes | count (1), then the major and minor number of each. Then an attribute block |
| 8 | moving picture | time between frames (2), way of playing (1: 0 once, 1 in a circle, 2 back and forth, 255 animated SVG), flash (1), count (1). Each frame has a major and minor number (4 + 4), a time, x and y (2 each). Then an attribute block |
| 12 | text, such as the name of a sound file | length (2) and the text |
| 16 | picture made by effects | see below |
| 19 | animation made by effects | see below |

**Block 7, attributes.** Version 2.

| Offset | Size | Meaning |
|---|---|---|
| 8 | 1 | flags: 1 position given, 2 size given, 4 stretch, 8 tile, 16 align, 32 scale, 64 tile sideways, 128 tile downwards |
| 9 | 1 | alignment: 1 top, 2 bottom, 4 middle, 8 left, 16 right, 32 centre |
| 10 | 2 + 2 | x and y |
| 14 | 2 + 2 | width and height |
| 18 | 2 | the higher bits of the flags |
| 20 | 4 | reserved |

**Other blocks:**

| Type | Meaning |
|---|---|
| 1 | name of the theme: language (2), length (2), text |
| 2 | name of a picture file: number (4), length (2), text. Number 0 is the MBM file and 1 the MIF file |
| 3 | class: 0 normal or 1 icons of programs (1), number of blocks (4), and the blocks for the pictures. The phone's reader looks for those blocks only here |
| 9 | the theme changes another one for a language: type (1), number of the other theme (4 + 4) |
| 10 | background, only in themes that aren't scalable: kind (1), length (2), name of the MBM file, number of the picture in it. The compiler writes kinds 0 and 1 for the idle screen and 2 for the pinboard. The phone's reader uses only 0 |
| 11 | when and by whom it was made: time (4 + 4, higher half first, in steps of 100 ns), version of the compiler (4), 0 (4), author, copyright, release of the system (1 + 1), name of the tool. Each text has its length (2) in front |
| 13 | only for release 2.6: the bytes 2 and 6, number of blocks (4), blocks |
| 14 | the phone it was made for, as text |
| 15 | only for some languages: 1 = left to right or 2 = right to left (2), language (2), number of blocks (4), blocks |
| 18 | for one release and all later ones: major and minor (1 + 1), reserved (8), number of blocks (4), blocks |

**Pictures made by effects.** Block 16 has the picture's own number, a second number it can refer to, the input and output layer, and a count at offset 32. From offset 34 on follow blocks of type 17, one for each effect. An effect has the number of its plug-in (4), two inputs and an output (a layer and a mode each), a count (2) and the parameters from offset 20 on. A parameter has:

| Size | Meaning |
|---|---|
| 2 | length |
| 1 | reserved |
| 1 | kind: 0 number, 1 text or data, 2 picture, 3 name of a changing value |
| 2 | length of the name |
| | the name and the value. A number or the name of a changing value takes 4 bytes. Text or data has a count (2) in front and 2 bytes for each unit. For a picture the value is the number of the picture, of the mask and of the file (4 each) |

The length of a parameter counts from its own first byte.

**Animations.** Block 19 has these parts after the picture's number:

| Offset | Size | Meaning |
|---|---|---|
| 16 | 1 | 1 = changes slowly from one look to another |
| 17 | 7 | reserved |
| 24 | 4 | input layer and its mode, output layer and its mode |
| 28 | 4 | shortest time between two frames |
| 32 | 2 | number of effects that are done once, before the animation |
| 34 | | those effects, then four lists. Each has its count (2) in front: effects for every frame, changing values, timing, values that depend on the size |

The effects are blocks of type 17. The other three lists hold blocks of type 20, with two numbers at 8 and 12 (4 each), a count of parameters at 16 (2) and the parameters from 18 on.

**Text source.** One command on a line, for example `SKINTYPE`, `PID`, `NAME`, `AUTHOR`, `BITMAP`, `COLORTABLE`, `FRAME`, `BMPANIM`, `APPICON`, `SCALABLEITEM`, `ANIMATION` and `RESTRICTION`. The compiler takes ASCII and UTF-16. It writes the `.skn` file, a list for the program that makes the MBM or MIF file, and the description of the installer package.

In the package of release 3 and later the pictures go to `\resource\skins\<number>` and the `.skn` file to `\private\10207114\import\<number>`. In a protected theme the `.skn` file and the sounds are listed apart, to be encrypted.

## Open questions and notes

- The compiler and the phone's reader use the same header file for the offsets, so their agreement says little about older or damaged files.
- The phone reads the picture number of a background as one byte, the compiler writes four.
- The phone counts the picture files of several themes on from each other: it adds the number of files that it has already loaded to the file number in the theme.
- What the picture numbers mean is a long list in the system's source. It is not copied here.
- No program for the PC that shows such a theme was found. The search was short.

## Sources

- Date: <https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCMain.cpp>
- [`AknsSrvDescriptorFileLayout.h`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/srvinc/AknsSrvDescriptorFileLayout.h)
- [`SDCBinOutput.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCBinOutput.cpp)
- [`AknsSrvChunkMaintainer.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/srvsrc/AknsSrvChunkMaintainer.cpp)
- [`SDCReader.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCReader.cpp)
- [`SDCMBMOutput.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCMBMOutput.cpp)
- [`SDCPkgOutput.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcsrc/SDCPkgOutput.cpp)
- [`SDCData.h`](https://github.com/SymbianSource/oss.FCL.sf.mw.uiresources/blob/b78660bec78835802edd6575b96897d4aba58376/skins/AknSkins/sdcinc/SDCData.h)
