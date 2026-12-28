---
id: sam-coup-mode-4
name: "SAM Coupé Mode 4"
also_known_as: []
kinds: ["raster"]
extensions: ["ss4", "scs4"]
mime_types: []
platforms: ["SAM Coupé"]
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "SAM Coupé Mode 4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["samCoupeMode4"]
opened_by: "open tool"
status: researched
needs: []
---

# SAM Coupé Mode 4

SAM Coupé Mode 4 is a graphics format for the SAM Coupé computer.

## How to recognise it

There is no signature. The shortest file has 24,617 bytes, as in [mode 3](../s/sam-coupe-screen-mode-1-3.md), so the length alone doesn't tell the two apart. Each change of colour adds four bytes. The last byte is `FF`.

## Versions and variants

The shortest file has 24,617 bytes. It gets longer when colours change part way down the screen; dexvert also lists 25,113 bytes, which is a file with 124 changes.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads, with colour changes; no writing |
| [scrimage](https://github.com/mfitzp/scrimage) (Python) | `sam2img` reads, with colour changes and flashing; `img2sam` writes |
| [ssx](https://github.com/flatduckrecords/ssx) (ZX Spectrum Next) | shows them on that computer, with the changes of colour; no flashing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Writing a SAM Coupé SCREEN$ Converter in Python](https://www.martinfitzpatrick.com/writing-a-sam-coupe-screen-converter-in-python/): the whole file in a table, both palettes, flashing and the changes of colour
- [World of SAM: Screen Modes](https://www.worldofsam.org/products/screen-modes): the pixels, the shortest length and the ending `.ss4`
- [Manual of the ssx viewer](https://github.com/flatduckrecords/ssx/blob/9fb4b2d6940b971fd2b79758856b05339de4d720/README.md)

## Samples

- [dexvert samples: samCoupeMode4](https://sembiance.com/fileFormatSamples/image/samCoupeMode4/)

## Original software

- [Flash!](https://www.worldofsam.org/products/flash) (Bo Jangeborg, MGT, 1989): the paint program that came with the computer; the page has version 1.1 as a disk image and a link to a scan of the manual
- [SAMPaint](https://www.worldofsam.org/products/sampaint) (Graham Burtenshaw, FRED Publishing, 1993): a later paint program, as a disk image
- The [SAM Coupé collection of TOSEC](https://archive.org/details/Sam_Coupe_TOSEC_2012_04_23) has both, `Flash Disc v1.1` and `Sam Paint`, in its folders for applications

The computer's own BASIC saves screens too. No program was opened for this page.

## Related formats

- [SAM Coupé modes 1 to 3](../s/sam-coupe-screen-mode-1-3.md)
- [SAM Coupé interlaced](../s/sam-coupe-interlaced-ssx.md)

## Technical specification

256x192 pixels with 16 colours.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 24,576 | pixels: 128 bytes in a row, rows from top to bottom, two pixels in a byte, the left one in the high half |
| 24,576 | 16 | palette A |
| 24,592 | 4 | palette A, store: colours of mode 3, put aside while mode 4 is on |
| 24,596 | 16 | palette B |
| 24,612 | 4 | palette B, store |
| 24,616 | 4 each | changes of colour |
| then | 1 | `FF`, the end |

The computer changes between palettes A and B, about three times a second by default, so that colours flash. Without flashing both are the same.

A change has four bytes: row, colour number (0 to 15), new colour for palette A, new colour for palette B. The row is one less than the row in the picture where the new colour starts, counted from 0 at the top. So the first row can't have a change. There can be 127 at most.

The colour byte is explained at [modes 1 to 3](../s/sam-coupe-screen-mode-1-3.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/SAM_Coup%C3%A9>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SAM_Coup%C3%A9_Mode_4), CC0
- [recoil: `recoil.fu` line 9018](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9018)
- [recoil: `recoil.fu` line 8956](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8956)
- [Writing a SAM Coupé SCREEN$ Converter in Python](https://www.martinfitzpatrick.com/writing-a-sam-coupe-screen-converter-in-python/)
- [World of SAM: Screen Modes](https://www.worldofsam.org/products/screen-modes)
- [Manual of the ssx viewer](https://github.com/flatduckrecords/ssx/blob/9fb4b2d6940b971fd2b79758856b05339de4d720/README.md)
- World of SAM: [Flash!](https://www.worldofsam.org/products/flash) and [SAMPaint](https://www.worldofsam.org/products/sampaint)
