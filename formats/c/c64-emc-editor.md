---
id: c64-emc-editor
name: "C64 EMC-editor"
also_known_as: []
kinds: ["raster"]
extensions: ["emc"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Magic Disk"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# C64 EMC-editor

A picture for the Commodore 64 from the EMC-editor, which the German disk magazine Magic Disk brought out in 1990. Each line has its own colours.

## How to recognise it

There is no signature. The file has exactly 17,412 bytes. The extension is `.emc`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 17,412 bytes, 192 lines |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeEmc`
- [GoDot: Magic Disk EMC loader](https://www.godot64.de/german/l_mdisk.htm): the parts of the file, the maker and the year (in German)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the editor, without a result. It has issues of Magic Disk 64 from 1990; which of them holds the editor is not known.

## Related formats

- [Wilcom EMC](../w/wilcom-esd-inp-embroidery.md): embroidery clip art with the same ending
- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line

## Technical specification

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 40` |
| 2 | `$4000` | eight sets of screen colours, 1,024 bytes apart; set n is for the lines whose number modulo 8 is n |
| 8,194 | `$6000` | bitmap, 8,000 bytes |
| 16,386 | `$8000` | colour memory, 1,000 bytes |
| 17,411 | `$8401` | background, in RECOIL |

The picture is in the multicolour mode, 2 bits for each pixel: 00 is the background, 01 the high half of the byte in the screen colours, 10 its low half, 11 the colour memory. RECOIL leaves out the first four and the last four lines and the first three squares of each row, and shows 148 × 192 pixels. The file isn't packed.

## Open questions and notes

- GoDot always takes black for the background and doesn't name the byte at 17,411.
- The C64 format list names a program EMC with files `.emc` by Master Design Group, and says that their format isn't described. No source says whether it is the same program.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11217](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11217)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [GoDot: Magic Disk EMC loader](https://www.godot64.de/german/l_mdisk.htm)
