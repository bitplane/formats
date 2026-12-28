---
id: bytemap-font
name: "ByteMap font (BMF)"
also_known_as: ["BMF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bmf"]
mime_types: []
platforms: ["any"]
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
needs: ["date", "developer", "samples", "original software", "specification"]
---

# ByteMap font (BMF)

A font with coloured letters for programs in 256 colours. Each pixel is one byte, and a palette comes with the font. Later versions can also hold soft edges and Unicode characters.

## How to recognise it

The first four bytes are `E1 E6 D5 1A`. The fifth is the version, `11` or `12`.

## Versions and variants

| Version | New |
|---|---|
| 1.1 | |
| 1.2 | bits for transparency, several palettes, characters above 255, kerning |

## What opens it

| Program | What it does |
|---|---|
| [minimicro-fonts](https://github.com/JoeStrout/minimicro-fonts) | reads and writes 1.1 and 1.2, for the Mini Micro computer |
| [monobit](https://github.com/robhagemans/monobit) | reads and writes 1.1 and 1.2 |
| [GZDoom](https://github.com/ZDoom/gzdoom) | uses such fonts in Doom games, without the additions of 1.2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- minimicro-fonts, [`bmfFonts.ms`](https://github.com/JoeStrout/minimicro-fonts/blob/9b3d84fb5db26558a81964c0bd865cfe14523fda/bmfFonts.ms)
- monobit, [`bmf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/bmf.py), with a list of open questions
- GZDoom, [`singlelumpfont.cpp`](https://github.com/ZDoom/gzdoom/blob/c26ce2e6ca2a0c770f140cb25dde0d30073ca8f7/src/common/fonts/singlelumpfont.cpp), `LoadBMF`
- [The format's own page](https://bmf.wz.cz/index.php?page=format) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing. The maker's own site refuses automated readers.

## Related formats

None known.

## Technical specification

Numbers of several bytes have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 1 | version: 0x11 or 0x12 |
| 5 | 1 | height of a line |
| 6 | 1 | from the baseline to the top of capitals, negative |
| 7 | 1 | from the baseline to the lowest point, 0 or positive |
| 8 | 1 | space to add after each character, with sign |
| 9 | 1 | height of small letters, negative |
| 10 | 1 | number of colours in use |
| 11 | 1 | highest colour in use |
| 12 | 1 | 1.2: bits of transparency in a pixel |
| 13 | 1 | 1.2: number of palettes minus 1 |
| 14 | 2 | not used |
| 16 | 1 | number of colours in the palette |
| 17 | 3 each | palette: red, green, blue, each 0 to 63 |
| | 1 | length of the title |
| | | title |
| | 2 | number of characters below 256 |
| | | these characters, each with 1 byte for its code in front |

Version 1.2 goes on:

| Size | Meaning |
|---|---|
| 4 | number of other characters |
| | these characters, each with 4 bytes for its code in front |
| 2 or 4 | number of kerning pairs, see the notes |
| 10 each | first character (4), second (4), change of the distance (2, with sign) |

**Character**

| Size | Meaning |
|---|---|
| 1 | width |
| 1 | height |
| 1 | shift to the right, with sign |
| 1 | shift down from the top of the capitals, with sign |
| 1 | step to the next character, with sign |
| width × height | pixels, from the top row down |

A pixel of 0 is transparent. The other values count the palette from 1, so 1 is the first colour. If all 8 bits are for transparency, the pixel is the opacity itself, and the letter has the first colour of the palette.

## Open questions and notes

- **Number of kerning pairs.** It has 2 bytes for minimicro-fonts and 4 for monobit.
- **Step to the next character.** minimicro-fonts takes it with sign, monobit and GZDoom without.
- **Shift down.** minimicro-fonts counts from the top of the capitals. monobit counts from the top of the line, which is the height of a line minus the part below the baseline.
- With 1 to 7 bits of transparency, monobit takes them to be the high bits of the pixel and calls this a guess. minimicro-fonts leaves the case open. How several palettes are stored is not known to either.

## Sources

- Date: no source
- minimicro-fonts, [`bmfFonts.ms`](https://github.com/JoeStrout/minimicro-fonts/blob/9b3d84fb5db26558a81964c0bd865cfe14523fda/bmfFonts.ms)
- monobit, [`bmf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/retro/bmf.py)
- GZDoom, [`singlelumpfont.cpp`](https://github.com/ZDoom/gzdoom/blob/c26ce2e6ca2a0c770f140cb25dde0d30073ca8f7/src/common/fonts/singlelumpfont.cpp)
- [The format's own page](https://bmf.wz.cz/index.php?page=format)
