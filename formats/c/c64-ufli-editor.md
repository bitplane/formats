---
id: c64-ufli-editor
name: "C64 UFLI-editor"
also_known_as: []
kinds: ["raster"]
extensions: ["ufl"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Crest"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the disk with version 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["uflEditor"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# C64 UFLI-editor

A picture from the UFLI-editor for the Commodore 64. It has new colours every second line, and wide movable objects (sprites) add one more.

## How to recognise it

There is no signature. The extension is `.ufl`. A plain file has 16,194 bytes.

## Versions and variants

Plain and packed files both exist, with the same extension.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeUfl`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, with the parts that RECOIL doesn't use

## Samples

- [dexvert samples: uflEditor](https://sembiance.com/fileFormatSamples/image/uflEditor/)

## Original software

- [Krestology Tools](https://archive.org/details/d64_Krestology_Tools_1996_Crest) (Crest, 1996): a disk image with `UFLI-EDITOR V1.0`
- [UFLI-Editor 1.0](https://archive.org/download/Commodore_C64_TOSEC_2012_04_23/Commodore_C64_TOSEC_2012_04_23.zip/Commodore%20C64%20%5BTOSEC%20v2012-04-23%5D/Applications/Commodore%20C64%20-%20Applications%20-%20%5BPRG%5D%20%28TOSEC-v2012-04-14_CM%29/UFLI-Editor%20v1.0%20%2819xx%29%28Crest%29.zip) (Crest): from TOSEC's collection
- [Page in the Commodore 64 Scene Database](https://csdb.dk/release/?id=12670) (not checked: the site refuses automated readers)

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [UIFLI-editor](../c/c64-uifli-editor.md): two such pictures shown in turn

## Technical specification

A plain file has 16,194 bytes: the load address and the memory from `$4000` to `$7F3F`. The C64 format list calls the load address unknown; it follows from RECOIL's offsets.

| Offset | Memory | Content |
|---|---|---|
| 2 | `$4000` | 60 sprites of 64 bytes |
| 3,842 | `$4F00` | a sprite that covers the first 24 pixels |
| 3,906 | `$4F40` | an empty sprite |
| 4,081 | `$4FEF` | 1 if each sprite column has its own colour |
| 4,082 | `$4FF0` | the colour of all sprites, if the byte before isn't 1 |
| 4,083 | `$4FF1` | colour of the border |
| 4,084 | `$4FF2` | the six colours of the sprite columns, if the byte at 4,081 is 1 |
| 4,098 | `$5000` | four sets of colours, 1,024 bytes apart |
| 8,194 | `$6000` | bitmap, 8,000 bytes |

The bitmap has one bit for each pixel and is stored square by square, 8 bytes each. Set n of the colours is for lines 2n and 2n + 1 of each row of squares. Where a bit of the bitmap is set, the pixel has the high half of the colour byte. Where it is clear, a set bit of the sprite gives the sprite's colour, and otherwise the pixel has the low half of the colour byte.

The sprites are twice as wide as normal. In RECOIL, for line y of the picture and column c (counted in groups of 8 pixels, without the first three):

- sprite number = (y ÷ 40, rounded down) × 12 + 6, if bit 1 of y is set, + c ÷ 6, rounded down
- row in the sprite = ((y + 1) ÷ 2, rounded down) modulo 21

The first three squares of each row can't get new colours in time. RECOIL leaves them out, so 288 × 200 pixels remain.

In a packed file the third byte is the mark. The data after it is read forwards: the mark is followed by a count, where 0 means 256, and the byte to repeat; other bytes stand for themselves. The result is a plain file from offset 2 on.

## Open questions and notes

- The C64 format list also names a routine that shows the picture, at `$1000` to `$12C7`. RECOIL's files don't have it.

## Sources

- Date, as a limit: [Krestology Tools](https://archive.org/details/d64_Krestology_Tools_1996_Crest), 1996 by its title
- Contents of the Krestology Tools disk: `DEMOS.SB-info/CBMDirs.txt` in the [Scenebase collection](https://archive.org/details/scenebase-complete_202508)
- [recoil: `recoil.fu` line 12205](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12205)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
