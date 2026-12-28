---
id: dos-screen-font
name: "DOS screen font (F08, F14, F16)"
also_known_as: ["F06", "F08", "F14", "F16", "F19", "VGA font", "code page bitmap", "raw console font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["f06", "f08", "f14", "f16", "f19", "fnt"]
mime_types: []
platforms: ["DOS", "Linux"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# DOS screen font (F08, F14, F16)

The letters of the text screen, as the EGA and VGA cards keep them: 256 pictures, 8 pixels wide, and nothing else. The ending often gives the height. Artists who draw with text characters still use such files.

## How to recognise it

There is no signature. The size of the file is 256 times the height: 1536 bytes for 6 rows, 2048 for 8, 3584 for 14, 4096 for 16 and 4864 for 19.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Moebius](https://github.com/blocktronics/moebius) | an editor for text art, draws with these fonts |
| [monobit](https://github.com/robhagemans/monobit) | reads and writes the files, takes the height from the ending |
| [kbd](https://github.com/legionus/kbd) | loads them into the Linux text screen |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- kbd: [`setfont.c`](https://github.com/legionus/kbd/blob/0e9573ac68a5742fd9c6892c6e536e86b71f0aa2/src/libkfont/setfont.c)
- Moebius: [`font.js`](https://github.com/blocktronics/moebius/blob/1f624d62654d614177635ab18a288253c3b917eb/app/libtextmode/font.js)
- monobit: [`raw.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/raw.py)
- dos-font-utils: [`README.md`](https://github.com/twardoch/dos-font-utils/blob/2b6466ac6e0a8a2ed275ebfd29f91372b1d2c913/README.md), which says that the number in the ending is the height, from 4 to 20 rows

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Raw Bitmap Font (RBF)](../r/raw-bitmap-font.md)
- [DOS code page fonts (CPI)](../d/dos-code-page-information.md): many of these fonts in one file
- [PC Screen Font (PSF)](../p/pc-screen-font.md)

## Technical specification

Letter 0 comes first, then letter 1 and so on up to 255. Each has one byte for each row, from the top. The highest bit is the left pixel, and 1 is ink. So letter c begins at c × height, and the height is the size of the file divided by 256.

**The ninth column.** VGA text can be 9 pixels wide. The extra column isn't in the file. Moebius leaves it empty, except for the letters C0 to DF (hexadecimal), where it repeats the eighth pixel so that lines and frames join up.

**Related files that kbd reads**

| Size of the file | Content |
|---|---|
| 256 × height + 40 | a header of 40 bytes, then one font |
| 9780 | the same with three fonts: 16 rows at offset 40, 14 rows at 4142 and 8 rows at 7732 |
| 32768 | what `restorefont` saves: fonts with 512 letters, 32 bytes for each. Only the first half is used |

Between the three fonts of the second kind lie 6 bytes.

## Open questions and notes

- monobit takes the height from the digits after `f`, `8` or `9` in the ending, such as `.f16` or `.814`. The other two divide the size by 256.

## Sources

- Date: no source
- kbd: [`setfont.c`](https://github.com/legionus/kbd/blob/0e9573ac68a5742fd9c6892c6e536e86b71f0aa2/src/libkfont/setfont.c)
- Moebius: [`font.js`](https://github.com/blocktronics/moebius/blob/1f624d62654d614177635ab18a288253c3b917eb/app/libtextmode/font.js)
- monobit: [`raw.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/raw.py)
