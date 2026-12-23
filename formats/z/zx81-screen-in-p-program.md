---
id: zx81-screen-in-p-program
name: "ZX81 screen in .P program"
also_known_as: []
kinds: ["raster"]
extensions: ["p"]
mime_types: []
platforms: ["ZX81"]
developers: ["Sinclair Research"]
first_released: "1981"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sinclairBASIC"]
opened_by: "open tool"
status: researched
needs: []
---

# ZX81 screen in .P program

A program for the Sinclair ZX81, as saved on cassette. The file has a copy of the screen inside, and many programs do nothing but draw a picture.

## How to recognise it

No signature.

## Versions and variants

| Extension | Computer |
|---|---|
| `.p`, `.81` | ZX81 |
| `.o`, `.80` | ZX80; has no screen inside |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | runs simple programs to get their picture; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [No$ZX: ZX80/ZX81 technical information](https://problemkaputt.de/zxdocs.htm), with the layout of the file

## Samples

- [dexvert samples: sinclairBASIC](https://sembiance.com/fileFormatSamples/image/sinclairBASIC/)

## Original software

The ZX81 itself; emulators write such files too.

## Related formats

- [ZXpaintyONE](../z/zxpaintyone.md): writes ZX81 programs
- [XL-Paint](../x/xl-paint.md): the same extension `.raw` is used for plain ZX81 screens

## Technical specification

The file is a copy of the memory of the computer from address 4009 (hex) on. It has the settings of the system, the BASIC program, the screen and the variables. The number at 400C in memory says where the screen is. The screen has 24 lines of up to 32 characters, and each line ends with the byte 76 (hex). A character is one of 64 fixed shapes, and the highest bit swaps black and white.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ZX81>
- [recoil: `recoil.fu` line 6543](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6543)
- <https://problemkaputt.de/zxdocs.htm>
