---
id: shp-loadstar
name: "SHP (Loadstar)"
also_known_as: []
kinds: ["raster"]
extensions: ["shp"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Loadstar"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "SHP (Loadstar)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["loadstarSHP"]
opened_by: "open tool"
status: researched
needs: []
---

# SHP (Loadstar)

SHP (aka Shape) is a graphic file format that was used on Commodore 64 [LOADSTAR](https://fileformats.archiveteam.org/wiki/Loadstar) disks. Over 1,300 images were distributed in this format on LOADSTAR. This format is also used as the image format for DotBASIC+ programs. It supports both multi-color and hi-res images.

## How to recognise it

No fixed signature. The third byte tells the kinds apart; see below. dexvert notes that TrID tends to call these files Interpaint bitmaps.

## Versions and variants

| Third byte | Picture |
|---|---|
| `00` | multicolour, 320x200 |
| `80` | hi-res, 320x200 |
| `A7` | hi-res, 312x200 |
| `A8` | hi-res, 320 wide, height in the file |
| `E8` | multicolour, 320x200 |

From RECOIL's source.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the kinds in the table; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [STB Clone+ 1.1 (Commodore 64)](https://archive.org/details/Loadstar_Issue_128_199x_Softdisk_Side_C)
- [STB Clone Print 2.0 (Commodore 64)](https://archive.org/details/Loadstar_Issue_160_199x_Softdisk_Side_C)

## Documentation

- [GoDot: Loadstar loader](https://www.godot64.de/german/l_loadstar.htm): the parts of the old and the new form, and the marks for the packing (in German)

### More links

- <https://thec64community.online/thread/287/loadstar-diskmag-works-c64mini>

## Samples

- [dexvert samples: loadstarSHP](https://sembiance.com/fileFormatSamples/image/loadstarSHP/)

## Original software

The pictures came on the disks of the magazine, with the program that shows them.

- [LOADSTAR 20](https://archive.org/details/Loadstar_Issue_020_1985_Softdisk_Side_A), Commodore 64, 1985: side A
- [LOADSTAR 40](https://archive.org/details/Loadstar_Issue_040_1987_Softdisk_Side_B), 1987: side B

What is on these two sides was not looked at.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the multicolour kind unpacks to the same layout

## Technical specification

The bitmap, the screen memory and the colour memory are packed one after the other, and each has its own mark. The mark is followed by a count, where 0 means 256, and the byte to repeat. Other bytes stand for themselves.

The file starts with the load address, `$4000`. The third byte tells the kind, and what follows depends on it:

| Byte 2 | Byte 3 | Byte 4 | Byte 5 | Packed data from |
|---|---|---|---|---|
| `00` | mark for the bitmap | background | | 5 |
| `80` | mark for the bitmap | | | 4 |
| `A7`, `A8` | height in units of 8 lines | mark for the bitmap | | 5 |
| `E8` | height in units of 8 lines | background | mark for the bitmap | 6 |

| Part | Length | Mark |
|---|---|---|
| bitmap | 8,000 bytes for a full picture | from the header |
| screen memory | 1,000 bytes | `00` |
| colour memory, only for multicolour | 1,000 bytes | `FF` for `00`, `D8` for `E8` |

In an `E8` file one byte `FF` stands between the screen memory and the colour memory.

GoDot calls `A8` and `E8` the old form and `80` and `00` the new one. Pictures of the old form can be lower than 200 lines; their parts are shorter then. RECOIL reads `A7` and `E8` files only with the height 25. In `A7` a row has 39 squares.

Bitmap and colours are used as in a [KoalaPainter](../k/koalapainter.md) picture for multicolour. Otherwise there is one bit for each pixel, and the byte in the screen memory has the colour of the set bits in its high half and that of the clear bits in its low half. From [RECOIL's `recoil.fu`, line 10959](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10959).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SHP_(Loadstar)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SHP_(Loadstar)), CC0
- [recoil: `recoil.fu` line 10959](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10959)
- [GoDot: Loadstar loader](https://www.godot64.de/german/l_loadstar.htm)
