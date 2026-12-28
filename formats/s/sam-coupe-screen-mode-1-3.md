---
id: sam-coupe-screen-mode-1-3
name: "SAM Coupe SCREEN$ mode 1-3"
also_known_as: []
kinds: ["raster"]
extensions: ["ss1", "ss2", "ss3"]
mime_types: []
platforms: ["SAM Coupé"]
developers: []
first_released: "1989"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["samCoupeMode1", "samCoupeMode2", "samCoupeMode3"]
opened_by: "open tool"
status: researched
needs: []
---

# SAM Coupe SCREEN$ mode 1-3

Screens saved on the SAM Coupé, a home computer from 1989, in its first three screen modes.

## How to recognise it

There is no signature. The shortest files have 6,953 bytes in mode 1, 14,377 in mode 2 and 24,617 in mode 3, which is also the length of a [mode 4](../s/sam-coup-mode-4.md) screen. Each change of colour adds four bytes. The last byte is `FF`.

## Versions and variants

| Extension | Shortest file | Picture |
|---|---|---|
| `.ss1` | 6,953 | 256x192, two colours in each 8x8 block, in the layout of the ZX Spectrum |
| `.ss2` | 14,377 | 256x192, two colours in each 8x1 block |
| `.ss3` | 24,617 | 512x192, four colours |

Lengths from World of SAM. dexvert lists 7,461, 14,885 and 24,633 bytes: files with 127, 127 and 4 changes of colour.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all three; no writing |
| [ssx](https://github.com/flatduckrecords/ssx) (ZX Spectrum Next) | shows mode 3 on that computer, with the changes of colour; no flashing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [World of SAM: Screen Modes](https://www.worldofsam.org/products/screen-modes): the pixels and attributes of all four modes, and the shortest lengths
- [Writing a SAM Coupé SCREEN$ Converter in Python](https://www.martinfitzpatrick.com/writing-a-sam-coupe-screen-converter-in-python/): the palettes and the changes of colour after the picture
- [Manual of the ssx viewer](https://github.com/flatduckrecords/ssx/blob/9fb4b2d6940b971fd2b79758856b05339de4d720/README.md)

## Samples

- [dexvert samples: samCoupeMode1](https://sembiance.com/fileFormatSamples/image/samCoupeMode1/)
- [dexvert samples: samCoupeMode2](https://sembiance.com/fileFormatSamples/image/samCoupeMode2/)
- [dexvert samples: samCoupeMode3](https://sembiance.com/fileFormatSamples/image/samCoupeMode3/)

## Original software

- [Flash!](https://www.worldofsam.org/products/flash) (Bo Jangeborg, MGT, 1989): the paint program that came with the computer; the page has version 1.1 as a disk image and a link to a scan of the manual
- [SAMPaint](https://www.worldofsam.org/products/sampaint) (Graham Burtenshaw, FRED Publishing, 1993): a later paint program, as a disk image
- The [SAM Coupé collection of TOSEC](https://archive.org/details/Sam_Coupe_TOSEC_2012_04_23) has both, `Flash Disc v1.1` and `Sam Paint`, in its folders for applications

The computer's own BASIC saves screens too. No program was opened for this page.

## Related formats

- [SAM Coupé Mode 4](../s/sam-coup-mode-4.md)
- [SAM Coupé interlaced](../s/sam-coupe-interlaced-ssx.md)

## Technical specification

A file is a copy of the screen memory, then 40 bytes of palettes, then a list of colour changes that ends with the byte `FF`.

| Part | Mode 1 | Mode 2 | Mode 3 |
|---|---|---|---|
| Pixels | 0, 6,144 bytes | 0, 6,144 bytes | 0, 24,576 bytes |
| Unused | none | 6,144, 2,048 bytes | none |
| Attributes | 6,144, 768 bytes | 8,192, 6,144 bytes | none |
| Palettes | 6,912 | 14,336 | 24,576 |
| Changes | 6,952 | 14,376 | 24,616 |

### Pixels

- Mode 1: one bit for a pixel, 32 bytes in a row, the highest bit left. The rows are in the order of the [ZX Spectrum's screen](../s/scr-zx-spectrum.md). One attribute byte belongs to each block of 8x8 pixels, 32 in a row and 24 rows.
- Mode 2: the same, but the rows go plainly from top to bottom, and there is an attribute byte for each 8 pixels of each row.
- Mode 3: two bits for a pixel, 128 bytes in a row, the leftmost pixel in the highest bits. The two bits stand the other way round: the value 1 means colour 2 and the value 2 means colour 1. Pixels are half as wide as in the other modes.

In an attribute, bits 0 to 2 are the colour of the pixels that are 1, and bits 3 to 5 the colour of the pixels that are 0. Bit 6 adds 8 to both. Bit 7 is flashing in mode 1.

### Palettes and changes

| Offset in this part | Size | Meaning |
|---|---|---|
| 0 | 16 | palette A |
| 16 | 4 | palette A, store: colours that the computer puts aside when it changes between mode 3 and mode 4 |
| 20 | 16 | palette B |
| 36 | 4 | palette B, store |

The computer changes between palettes A and B, about three times a second by default. That is how colours flash; without flashing both are the same. RECOIL only uses palette A, and in mode 3 its first four colours.

A change has four bytes: row, colour number (0 to 15), new colour for palette A, new colour for palette B. The row is one less than the row in the picture where the new colour starts, counted from 0 at the top. So the first row can't have a change. There can be 127 at most.

### Colour byte

| Bit | Adds |
|---|---|
| 0, 1, 2 | 49 (hex) to blue, red, green |
| 3 | 24 (hex) to all three |
| 4, 5, 6 | 92 (hex) to blue, red, green |

That gives 128 colours. The amounts are RECOIL's.

## Open questions and notes

- World of SAM gives the attributes of mode 2 as four bits for each colour (0 to 3 for the ones, 4 to 7 for the zeros). RECOIL reads them as in mode 1. No file was opened to find out which is right.
- The article on the converter is about mode 4; it says that the part after the picture is the same in mode 3.

## Sources

- Date: <https://en.wikipedia.org/wiki/SAM_Coup%C3%A9>
- [recoil: `recoil.fu` line 9000](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9000)
- [recoil: `recoil.fu` line 8956](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8956)
- [World of SAM: Screen Modes](https://www.worldofsam.org/products/screen-modes)
- [Writing a SAM Coupé SCREEN$ Converter in Python](https://www.martinfitzpatrick.com/writing-a-sam-coupe-screen-converter-in-python/)
- [Manual of the ssx viewer](https://github.com/flatduckrecords/ssx/blob/9fb4b2d6940b971fd2b79758856b05339de4d720/README.md)
- World of SAM: [Flash!](https://www.worldofsam.org/products/flash) and [SAMPaint](https://www.worldofsam.org/products/sampaint)
