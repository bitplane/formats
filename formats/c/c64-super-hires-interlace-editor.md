---
id: c64-super-hires-interlace-editor
name: "C64 Super Hires Interlace Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["shi"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Vermes"]
first_released: "<=1994"
date_basis: "sourced limit: the date of a version of the program"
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

# C64 Super Hires Interlace Editor

A small, detailed picture for the Commodore 64 made of two images shown in turn. Movable objects (sprites) add colours.

## How to recognise it

There is no signature. The extension is `.shi`. In a plain file, which has 15,355 bytes, the third byte is zero.

## Versions and variants

| Kind | Length | Source |
|---|---|---|
| plain | 15,355 bytes, third byte 0 | RECOIL |
| packed | varies; RECOIL takes every other file as packed | RECOIL |
| a program that shows the picture | loads to `$0801` to `$855B`, 32,093 bytes | C64 format list |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeShi`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the parts of a picture saved as a program, with the sprite numbers

## Samples

None recorded yet.

## Original software

- [Super Hires Interlace Editor](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/SuperHiresInterlaceEditor.sfx) (Vermes, 3 December 1994)
- [Super Hires Interlace Editor 1.2](https://archive.org/details/d64_Super_Hires_Interlace_Editor_v1.2_19xx_Vermes) (Vermes): a disk image
- [Page in the Commodore 64 Scene Database](https://csdb.dk/release/?id=101835) (not checked: the site refuses automated readers)

## Related formats

- [Extend Super Hires Interlace Editor](../c/c64-extend-super-hires-interlace-editor.md): the same for a wider picture

## Technical specification

Two pictures with one bit for each pixel are shown in turn. Each has two layers of sprites, also with one bit for each pixel. A set bit in the upper layer wins, then one in the lower layer, then the bitmap. Each square of 8 × 8 pixels of the bitmap has two colours in one byte: the high half for the set bits, the low half for the clear ones.

### Plain `.shi`, from RECOIL's source

A picture has 96 × 200 pixels, 12 squares wide.

| Offset | Content |
|---|---|
| 3 | bitmap of the first picture, 2,400 bytes, 8 bytes for each square |
| 2,403 | bitmap of the second picture, 2,400 bytes |
| 4,803 | upper sprites of the first picture |
| 5,059 | lower sprites of the first picture |
| 9,923 | upper sprites of the second picture |
| 10,179 | lower sprites of the second picture |
| 15,043 | colours of the squares, 12 for each row, used for both pictures |
| 15,343 | four colours of the upper sprites, from left to right |
| 15,347 | four colours of the lower sprites |

A sprite takes 64 bytes: 21 rows of 3 bytes, and one more byte. Four sprites next to each other cover the 96 pixels. The next row of sprites, 21 lines lower, starts 512 bytes later, so that the upper and lower sprites take turns in the file. The third byte must be 0. What the first two bytes hold isn't said.

### Packed `.shi`

The data starts at offset 3. A byte below 128 says how many plain bytes follow. For a higher one, subtract 128: that many copies of the next byte. The result is a plain file from offset 3 on.

### The program

After the load address (`01 08`) come a line of BASIC that starts the program (`$0801` to `$080C`), a routine that copies the pictures (`$080D` to `$0860`) and one that shows them (`$0861` to `$095B`). The two pictures follow at `$095C` and `$475C`, 15,872 bytes each. They are copied to `$4000` and `$C000`. There each has the layout of a plain [`.shf` file](../c/c64-super-hires-fli-editor-shf-xl.md): eight sets of colours, one for each line of a square, with the sprite numbers behind each set, and the bitmap 8,192 bytes from the start.

## Open questions and notes

- The C64 format list calls the packed kind unknown. It only describes the program, and RECOIL only reads the plain and packed kinds. No source compares them.

## Sources

- Date, as a limit: the [directory of zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) has the program as released on 3 December 1994
- [recoil: `recoil.fu` line 11987](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11987)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
