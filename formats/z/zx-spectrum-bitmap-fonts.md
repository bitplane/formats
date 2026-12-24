---
id: zx-spectrum-bitmap-fonts
name: "ZX Spectrum bitmap fonts (CH4 / CH6 / CH8)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ch4", "ch6", "ch8", "chx"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~1982"
date_basis: "unsourced estimate"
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

# ZX Spectrum bitmap fonts (CH4 / CH6 / CH8)

Letter shapes for the ZX Spectrum. The number in the extension is the width of a letter in pixels.

## How to recognise it

| Extension | Mark |
|---|---|
| `.ch8`, `.ch6`, `.ch4` | none |
| `.chx` | `CHX` and two zero bytes at the start |
| font file of the Spectrum +3 | `PLUS3DOS`, `1A 01 00 80 03 00 00 03 00 03` at the start |

## Versions and variants

| Extension | What it holds |
|---|---|
| `.ch8`, `.ch6`, `.ch4` | black and white letters, 8 lines high |
| `.chx` | up to 256 large letters, which can have colours |
| font file of the Spectrum +3 | 96 letters, 8 × 8 pixels, after a header of the disk system +3DOS |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads `.ch8`, `.ch6`, `.ch4` and `.chx`; no writing |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/plus3dos.py) (Python) | reads and writes the font file of the Spectrum +3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `plus3dos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/plus3dos.py), source of a reader for the font file of the Spectrum +3

- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md): the font in the computer's ROM, `.ch8` files, and the letters a program can define
- [RECOIL's `recoil.fu`, line 6912](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6912): a reader of the four extensions

## Samples

None recorded yet.

## Original software

- [ZX-Paintbrush](https://sourcesolutions.itch.io/zx-paintbrush) for Windows is said to use `.ch8` and `.ch6`; the program was not tried

## Related formats

- [ZX-Paintbrush](../z/zx-paintbrush.md)

## Technical specification

**`.ch8`.** Each letter has eight bytes, one for each line from the top. A set bit is drawn, and the highest bit is the left pixel. The file has mostly 768 bytes: 96 letters from the space (32) to 127, like the font in the computer's ROM. That font differs from ASCII in three places: 94 is an arrow up, 96 a pound sign and 127 a copyright sign (SpectraLab). RECOIL takes any number of letters.

**`.chx`.** A list of 256 places in the file, two bytes each, starts at 5; 0 means there is no such letter. A letter starts with a byte that is 1 if it has no colours, else 0. Then come its width and its height, both in squares of 8x8 pixels. The squares follow row by row: eight bytes of pixels each, and a colour byte if the letter has colours. From [RECOIL's `recoil.fu`, line 6912](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6912).

**Font file of the Spectrum +3.** 896 bytes. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 9 | `PLUS3DOS` and `1A` |
| 9 | 2 | 1 and 0, the version of the header |
| 11 | 4 | length of the file, 896 |
| 15 | 1 | 3, a block of bytes |
| 16 | 2 | length of the data, 768 |
| 18 | 2 | place in memory where it is loaded |
| 20 | 107 | not used here |
| 127 | 1 | checksum: the sum of the 127 bytes before it, without the high part |
| 128 | 768 | 96 letters from the space (32) on, 8 bytes each, rows from the top. The highest bit is the left pixel |

From the source of monobit.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 6912](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6912)
- [monobit: `plus3dos.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/plus3dos.py)
- [SpectraLab: ZX Spectrum Graphics Format Reference](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/ZX_SPECTRUM_GRAPHICS_GUIDE.md)
