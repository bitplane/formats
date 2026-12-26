---
id: jeol-analysis-station
name: "JEOL Analysis Station files"
also_known_as: ["JEOL ASW"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["asw", "img", "map", "pts"]
mime_types: []
platforms: ["Windows"]
developers: ["JEOL"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "documentation", "specification"]
---

# JEOL Analysis Station files

Files of JEOL's Analysis Station, the software for X-ray analysis on the maker's electron microscopes. A project has one `.asw` file that lists all others. `.img` files hold a picture from the microscope, `.map` files the distribution of one chemical element, `.pts` files the single X-ray counts for every pixel, and `.eds` files a single spectrum.

## How to recognise it

| File | First four bytes | As a number |
|---|---|---|
| `.asw` | `00 00 00 00` | 0 |
| `.img`, `.map` | `34 00 00 00` | 52 |
| `.pts` | `30 01 00 00` | 304 |

These values are short, so the ending is needed as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/jeol/_api.py) (Python library, used by HyperSpy) | Reads all files of a project. |
| [jeol_eds_reader](https://github.com/arnduveg/jeol_eds_reader/blob/9559ef52e77c33d621654b49249c85d9bedc33f8/jeol_read.py) (Python) | A short script with fixed places for one sample: the picture of an `.img` file and the counts of a `.pts` file. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [jeol/_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/jeol/_api.py).
- [Notes of jeol_eds_reader](https://github.com/arnduveg/jeol_eds_reader/blob/9559ef52e77c33d621654b49249c85d9bedc33f8/README) on what the files of a project are.

## Samples

The repository of [jeol_eds_reader](https://github.com/arnduveg/jeol_eds_reader/blob/9559ef52e77c33d621654b49249c85d9bedc33f8/README) has a whole project in its `Sample` folder. Nothing in it was opened for this page.

## Original software

JEOL Analysis Station.

## Related formats

- [JEOL TEM image](../j/jeol-tem-image.md) and [JEOL WinSPM (JSPM)](../j/jeol-jspm.md) are other JEOL formats.
- [Lispix Ripple](../l/lispix-ripple.md) is an open format for the same data.

## Technical specification

All numbers have the low byte first. Dates are 64-bit floats that count days from 30 December 1899.

**Tree of values.** All these files except `.eds` hold a tree of named values. An entry is:

| Size | Meaning |
|---|---|
| 1 | 1 for an entry. Any other value ends the current branch and goes back one level; at the top level it ends the tree |
| 4 | Length of the name |
| | Name, with a zero byte at the end. Japanese text occurs |
| 4 | Type |
| 4 | Length of the value in bytes |
| | Value |

Types: 0 no value, 1 unsigned 8 bits, 2 unsigned 16 bits, 3 signed 32 bits, 4 32-bit float, 5 64-bit float; 6 to 10 lists of the same five in the same order; 11 yes or no; 12, 13 and 20 text; 14 a 16-bit index. An entry of any type opens a level, so that a value can have further entries below it. Each entry is closed by its own end byte.

**`.asw`.** The tree starts at byte 12. Below `SampleInfo`, `ViewInfo` and `ViewData` each file of the project has an entry with its path in `Filename`. The parts of the path are separated by `\` and it starts at the folder of the `.asw` file.

**`.img` and `.map`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 52 |
| 4 | 32 | Name of the format |
| 36 | 4 | Place of the head |
| 40 | 4 | Length of the head |
| 44 | 4 | Place of the data |

The tree starts 12 bytes after the place of the data. In it, `Image` has `Size` (width, height), `Bits` (the pixels, row by row), `Title` and `Created` (a date). `Instrument` has `ScanSize`, `Mag` and `AccV`. The width of the picture in micrometres is `ScanSize` × 1000 / `Mag`. The type of the entry `Bits` tells how the pixels are stored; the one sample that the second reader was written for has one byte per pixel.

**`.pts`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 304 |
| 4 | 8 | Name of the format |
| 12 | 8 | Two unknown numbers |
| 20 | 4 | Place of the head |
| 24 | 4 | Length of the head |
| 28 | 4 | Place of the counts |
| 32 | 4 | Length of the counts |
| 36 | 128 | Group |
| 164 | 132 | Memo |
| 296 | 8 | Date |

The tree starts 12 bytes after the place of the head. The size of the picture is the text `Pixels` below `PTTD Data`, `AnalyzableMap MeasData`, `Meas Cond`, for example `512x512`.

The counts are a stream of 16-bit words. The top four bits say what the other twelve hold:

| Top bits | Meaning |
|---|---|
| `8` | Column, in steps of 4096 / width |
| `9` | Row, in steps of 4096 / height |
| `A` | Brightness of the microscope picture at the current place |
| `B` | One X-ray count. The value is the channel, 0 to 4095 |

Column and row stay valid until a new word replaces them, so several counts can follow one place. The microscope scans the picture many times; a new scan starts when the row becomes smaller than the row before. RosettaSciIO begins each scan with column 0 until the first column word comes. The pictures and the spectra are the sums of all scans. `A` words are missing in files that hold no picture.

The energy of channel n in kiloelectronvolts is `CoefB` + `CoefA` × (n − z), where z is the entry `DigZ` of the detector setting that was used.

**`.eds`** has fixed places instead of a tree and holds a spectrum, not a picture. It is not described here.

## Open questions and notes

- The two readers disagree by one: jeol_eds_reader takes 1 from the column and row after dividing, RosettaSciIO doesn't. The script says of itself that the start of the counts is a guess.
- The types of the entry `Bits` in `.map` files are not listed in the sources.
- Still to find: which types of numbers occur in the pictures

## Sources

- Date: no source
- [jeol/_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/jeol/_api.py)
- [Notes of jeol_eds_reader](https://github.com/arnduveg/jeol_eds_reader/blob/9559ef52e77c33d621654b49249c85d9bedc33f8/README)
