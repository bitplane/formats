---
id: upb8
name: "UPB8 brush"
also_known_as: ["HAM-E brush", "Black Belt unpacked brush"]
kinds: ["raster"]
extensions: ["br8"]
mime_types: []
platforms: ["Amiga"]
developers: ["Black Belt Systems"]
first_released: "<=1991"
date_basis: "sourced limit: the manual that gives the layout"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# UPB8 brush

A piece cut out of a picture in REG-Paint, the 256-colour paint program for the HAM-E display device. It has up to 256 colours, and can have see-through parts.

## How to recognise it

Begins `FORM`, 4 bytes of length, then `UPB8`. REG-Paint uses the extension `.br8`.

## Versions and variants

One layout is known. A number in the header says how the see-through parts are stored:

| Brush | Stored as |
|---|---|
| nothing is see-through | the number 300 |
| one colour is see-through | the number of that colour |
| cut out by hand | the number 600, and a mask after the picture |

## What opens it

| Program | What it does |
|---|---|
| [pillow-imagemaster](https://github.com/bitplane/pillow-imagemaster) (Pillow plugin) | load and save |
| REG-Paint V2.R23 (closed, Amiga) | load and save |
| Imagemaster 1.60 and other Black Belt image programs (closed, Amiga) | load only, with the module `upb8rd`, which drops the see-through parts. The module is the same in every version from 1992 to 1995 |

## Documentation

- The manual of REG-Paint, 25 February 1991, on the disk below: gives the layout, under "File Formats"

## Samples

None from a real user was found.

## Original software

- REG-Paint V2.R23, on disk 2 of the HAM-E support software. A copy is on the [ANews 1 CD](https://discmaster.textfiles.com/browse/4907/AnewsCD01.iso/SiteWeb/Install/install/video_card), as `hame_d2.dms`. In that copy one bit is damaged, so it has to be mended before it unpacks. The program runs in an emulator without the HAM-E device, but the screen has the wrong colours
- [Imagemaster 1.60](https://aminet.net/package/gfx/edit/ImageMaster), from Aminet, for `upb8rd`

## Related formats

- [PLT8](../p/plt8-palette.md): the palettes of the same program
- [HAM-E](../h/ham-e.md): the pictures the device shows
- [PMBC](../p/plane-minimizing-bitmap.md) and [TRIM](../t/trim-imagemaster.md): later formats by the same maker

## Technical specification

From the manual, and checked in REG-Paint V2.R23 in an Amiga emulator. It loaded 9 files from a writer made from this layout and saved them again, all with the same pixels, colours and mask. Brushes cut in the program itself gave all three kinds of mask. `upb8rd` read the same colours from all of these 9 files and from the 9 copies saved by REG-Paint. It was not tried on a real Amiga or with a HAM-E.

Numbers are big-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `FORM` |
| 4 | 4 | length, see below |
| 8 | 4 | `UPB8` |
| 12 | 4 | width in pixels |
| 16 | 4 | height in pixels |
| 20 | 4 | how it is masked |
| 24 | 1024 | 256 colours, each a zero byte, then red, green and blue |
| 1048 | width × height | a colour number for each pixel |
| | width × height | the mask, only if the number at byte 20 is 600 |
| | 1 | a spare byte, only if the size so far is odd |

Pixels and mask run from left to right, then from top to bottom. Nothing is packed. In the mask 1 is shown and 0 is see-through. REG-Paint shows any other number too, and saves it as 1.

It looks like an IFF file but has no chunks inside, so general IFF tools can't list its parts.

**The length is not what IFF asks for.** REG-Paint writes the size of the whole file. IFF counts from byte 8, so the number is 8 too big. REG-Paint and `upb8rd` don't check it, and they load files with either number.

### Other mask numbers

The manual gives 0 to 255, 300 and 600. For the others, REG-Paint does this:

| Number | Read as |
|---|---|
| 256 to 299 | a see-through colour: the number less 256 |
| 301 or more, but not 600 | nothing is see-through |

### Widest brush

REG-Paint does not check the width, and crashes the computer if a row is longer than the space it has set aside: 1,040 pixels when loading, and 798 when saving. Brushes 1,040 and 797 wide worked, and 1,100 and 800 wide crashed. `upb8rd` reads wider ones: 5,000 pixels worked.

### Which kind the program writes

This depends on the "Trans" button at the time the brush is cut:

| Button | Cut as a box | Cut by hand |
|---|---|---|
| on, as it starts | the number of the background colour | the same |
| off | 300 | 600 and a mask |

A brush that was cut by hand with the button on has the background colour all around it.

## Open questions and notes

- No file from a real user was found. All files tested were made for the test.
- Only V2.R23 of REG-Paint was tried.

## Sources

- Layout: `paint.doc`, the manual of REG-Paint, updated for version 2.23 on 25 February 1991, read 2026-12-23
- What the program does: `paint` (398,024 bytes, V2.R23, 8 March 1991), read and run 2026-12-23
- `upb8rd` from Imagemaster 1.60, read and run 2026-12-23
