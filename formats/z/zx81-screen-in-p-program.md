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

A program for the Sinclair ZX81, as saved on cassette. The file has a copy of the screen inside, and some programs do nothing but draw a picture.

## How to recognise it

There is no signature. A ZX81 file usually starts with a zero byte, the version of the system. The two bytes at offset 11 give the end of the program in memory, low byte first; less 4009 (hex) that is the true length of the file.

## Versions and variants

| Extension | Computer | What it holds |
|---|---|---|
| `.81` | ZX81 | memory from 4009 (hex) to the end of the program |
| `.p` | ZX81 | the same, but often with some extra bytes at the end |
| `.80` | ZX80 | memory from 4000 (hex); has no screen inside |
| `.o` | ZX80 | the same, often with some extra bytes at the end |

From No$ZX's notes.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | runs simple programs to get their picture; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [No$ZX: ZX80/ZX81 technical information](https://problemkaputt.de/zxdocs.htm): the system's memory from 4009 (hex) on, the kinds of file, and the extra bytes at the end

## Samples

- [dexvert samples: sinclairBASIC](https://sembiance.com/fileFormatSamples/image/sinclairBASIC/)

## Original software

The ZX81 itself; emulators write such files too.

## Related formats

- [ZXpaintyONE](../z/zxpaintyone.md): writes ZX81 programs
- [XL-Paint](../x/xl-paint.md): the same extension `.raw` is used for plain ZX81 screens

## Technical specification

The file is a copy of the computer's memory from address 4009 (hex) on, so an offset in the file is the address less 4009. It has the settings of the system, the BASIC program, the screen and the variables. The name of the program is on the cassette, but not in the file. All addresses have the low byte first.

| Offset | Address (hex) | Size | Meaning |
|---|---|---|---|
| 0 | 4009 | 1 | version of the system: 0 on a ZX81 |
| 3 | 400C | 2 | address of the screen |
| 11 | 4014 | 2 | end of the program; the file goes up to the byte before it |
| 32 | 4029 | 2 | address of the BASIC line that runs at once after loading |
| 50 | 403B | 1 | bit 6: slow mode, in which the picture stays while the program works |

The screen starts with a byte 76 (hex). Then come 24 rows of up to 32 characters, and each row ends with another byte 76. A full screen has 793 bytes. A program saved in slow mode must have all 25 of these bytes. The low six bits of a character choose one of 64 fixed shapes of 8x8 pixels, and the highest bit swaps black and white. The shapes aren't in the file.

Extra bytes at the end of `.p` files come from old programs that made them: one byte, 28 to 38 bytes, or enough to make the length a multiple of 128.

## Open questions and notes

- RECOIL doesn't just show the screen that is saved in the file. It runs the program as far as simple commands go, because many programs draw their picture only when they run.
- Some `.p` files have their old long file name in ZX81 characters in the memory that the computer uses for the printer (403C to 405C). No$ZX's notes give the place as 003F, which is probably counted from 4000 (hex); that would be offset 36 (hex) in the file.

## Sources

- Date: <https://en.wikipedia.org/wiki/ZX81>
- [recoil: `recoil.fu` line 6543](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6543)
- <https://problemkaputt.de/zxdocs.htm>
