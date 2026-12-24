---
id: nirvana-tiles-zx-spectrum
name: "NIRVANA tiles (ZX Spectrum)"
also_known_as: ["btile", "wtile", "NIRVANA+ tiles"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["btile", "wtile"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Einar Saukas"]
first_released: "unknown"
date_basis: "no source for the year read"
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

# NIRVANA tiles (ZX Spectrum)

NIRVANA and NIRVANA+ are engines for ZX Spectrum games that change the colours on every second screen line, where the computer alone can do it only on every eighth. Their tiles are kept in files without a header: `.btile` for tiles of 16×16 points and `.wtile` for 24×16.

## How to recognise it

There is no signature. The length of a `.btile` file is a multiple of 48 bytes, that of a `.wtile` file a multiple of 72.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) | opens, edits and saves both kinds in the browser |
| [z88dk](https://github.com/z88dk/z88dk) | contains the engines, which draw the tiles in a game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`NIRVANAP_ENGINE.asm.m4`](https://github.com/z88dk/z88dk/blob/198f20fea175bb50cda30c2cb1e9514dd379e616/libsrc/target/zx/nirvanap/z80/NIRVANAP_ENGINE.asm.m4): the NIRVANA+ engine; its routines for drawing tiles show the layout
- [`NIRVANAM_ENGINE.asm.m4`](https://github.com/z88dk/z88dk/blob/198f20fea175bb50cda30c2cb1e9514dd379e616/libsrc/target/zx/nirvanam/z80/NIRVANAM_ENGINE.asm.m4): the same tiles in another version of the engine
- [NIRVANA+ readme](https://github.com/z88dk/z88dk/blob/198f20fea175bb50cda30c2cb1e9514dd379e616/libsrc/target/zx/nirvanap/readme.txt)
- [SpectraLab: `screen_editor.js`](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_editor.js), an independent reader of both kinds

## Samples

None recorded yet.

## Original software

Not known. The engines only draw the tiles.

## Related formats

- [Multicolor (ZX Spectrum)](../m/multicolor.md): whole screens with colours for every second line
- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md): the normal screen of the computer

## Technical specification

The tiles follow each other without a header. The engine finds a tile by multiplying its number, 0 to 255, by 48 or 72.

| | `.btile` | `.wtile` |
|---|---|---|
| Size of a tile | 16×16 points | 24×16 points |
| Points | 32 bytes, 2 for each row | 48 bytes, 3 for each row |
| Colours | 16 bytes | 24 bytes |
| Order of the colours | the 8 bytes of the left column from top to bottom, then the 8 of the right column | row by row, 3 bytes for each row |

The rows of points run from top to bottom and the bytes of a row from left to right. The highest bit of a byte is the leftmost point.

Each colour byte is for 8 points side by side in two rows. It is the computer's usual colour byte: ink (0 to 7), plus 8 times paper (0 to 7), plus 64 for bright, plus 128 for flashing.

## Open questions and notes

- The engine's author had a page about it, which is gone.

## Sources

- [`NIRVANAP_ENGINE.asm.m4`](https://github.com/z88dk/z88dk/blob/198f20fea175bb50cda30c2cb1e9514dd379e616/libsrc/target/zx/nirvanap/z80/NIRVANAP_ENGINE.asm.m4)
- [`NIRVANAM_ENGINE.asm.m4`](https://github.com/z88dk/z88dk/blob/198f20fea175bb50cda30c2cb1e9514dd379e616/libsrc/target/zx/nirvanam/z80/NIRVANAM_ENGINE.asm.m4)
- [NIRVANA+ readme](https://github.com/z88dk/z88dk/blob/198f20fea175bb50cda30c2cb1e9514dd379e616/libsrc/target/zx/nirvanap/readme.txt)
- [SpectraLab: `screen_editor.js`](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/screen_editor.js)
