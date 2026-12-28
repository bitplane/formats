---
id: ionscope-sicm
name: "IonScope SICM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["IonScope"]
first_released: "<=2008"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# IonScope SICM

Pictures from a microscope by IonScope that feels a surface with a glass tube filled with salt water. It measures the ion current through the tube's opening, so it can be used on living cells.

## How to recognise it

There is no text to look for. The first two bytes hold the number 50, and the length of the file is 830 plus two bytes for each pixel. The extension is `.img`, which many other formats use.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sicmfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sicmfile.c), Gwyddion's reader by Matthew Caldwell, in a copy of its source on GitHub
- [Ionscope brochure](https://cmurdc.cmu.edu.tw/HVIS/workshop/990114-Ionscope_Brochure_vSept.pdf) (PDF): gives the picture format as IMG with 16-bit grey values and 64 × 64 to 1024 × 1024 pixels

## Samples

None recorded yet.

## Original software

Not found: archive.org and the site of [Ionscope](https://www.ionscope.com/) were searched. The site describes the software but doesn't offer it.

## Related formats

- [Burleigh SPM](../b/burleigh-spm.md): another format with the same extension

## Technical specification

From Gwyddion's source. No second reader was found. The header is a stored record of a Pascal program. Numbers are little-endian. "Real" is the 6-byte floating point number of Turbo Pascal. Texts start with a byte for their length and have a fixed room after it.

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | version, 50 |
| 2, 4 | 2 each | width and height |
| 6 | 6 | full range of the high-voltage amplifier, real |
| 12 | 6 | full range of the output converter, real |
| 18 | 6 | full range of the input converter, real |
| 24 | 6 | gain, real |
| 30, 36, 42 | 6 each | movement of the scanner in x, y and z in micrometres per volt, real |
| 48 | 6 | gain in z, real |
| 54 | 2 | highest reading |
| 56 | 6 | width of the area, in units of 10 nanometres, real |
| 72, 78, 84 | 6 each | loop gain, set point, voltage of the tip, real |
| 134 | 6 | angle, real |
| 156 | 79 | date, text |
| 235 | 79 | time, text |
| 314 | 2 | kind of scan |
| 316 | 2 | version again |
| 830 | | pixels |

Between these lie more settings, a comment and a title of up to 80 characters, and four texts of up to 40 characters that describe the mode, the loop, the size and the place.

**Pixels**: signed 16-bit numbers, bottom row first. The first letter of the mode text says what they are:

- `C`: a current. It cannot be scaled, as the factor of the outside amplifier is not in the file
- `A`: a voltage: value × range of the input converter / 32767
- anything else: a height: value × movement in z × range of the high-voltage amplifier × range of the output converter / 32767, in micrometres

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [sicmfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sicmfile.c)
