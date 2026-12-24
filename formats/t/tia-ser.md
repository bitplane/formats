---
id: tia-ser
name: "TIA series data (SER)"
also_known_as: ["Emispec series data", "ES Vision series data"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["ser"]
mime_types: []
platforms: ["Windows"]
developers: ["Emispec Systems", "FEI"]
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
needs: ["date", "samples", "original software"]
---

# TIA series data (SER)

Pictures and spectra from electron microscopes by FEI. The program TIA (Tecnai Imaging and Analysis) writes them; before FEI had it, it was ES Vision by the firm Emispec. One file can hold a whole series: many pictures, or a spectrum for each point of a scan.

## How to recognise it

The file starts with `49 49 97 01`. The two letters `II` mean low byte first, and `97 01` is the number of the format, 0197 (hexadecimal).

The ending `.ser` is also used for films made with telescopes, a different format: [SER](../s/ser-astronomy-video.md).

## Versions and variants

| Version at byte 4 | What changed | Source |
|---|---|---|
| 0210 (hex) | places in the file are 4 bytes long | [Emispec's description](https://web.archive.org/web/2013/http://www.microscopy.cen.dtu.dk/~cbb/info/TIAformat/index.html) |
| 0220 (hex) | TIA 4.7.3 and later; places in the file are 8 bytes long | [openNCEM](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/ser.py) |

## What opens it

| Program | What it does |
|---|---|
| [openNCEM `ncempy`](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/ser.py) | reads both versions, pictures and spectra |
| [Gwyddion](http://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads; the copy of its source that was checked takes only version 0210 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TIA format](https://web.archive.org/web/2013/http://www.microscopy.cen.dtu.dk/~cbb/info/TIAformat/index.html): Emispec's own description of the file, copied by Chris Boothroyd (archived copy; the original is gone)
- [openNCEM: `ser.py`](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/ser.py): a reader in Python that also knows the newer version. In 6 of the last 300 changes to the project the message says that an AI tool helped
- [Gwyddion: `tiaser.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/tiaser.c): a reader in C, in a copy of Gwyddion's source

## Samples

None recorded yet.

## Original software

TIA came with FEI's microscopes. No copy to download was found.

## Related formats

- [SER](../s/ser-astronomy-video.md): another format with the same ending

## Technical specification

All numbers have the low byte first.

**Start of the file**

| Byte | Size | Meaning |
|---|---|---|
| 0 | 2 | `II` |
| 2 | 2 | 0197 (hex) |
| 4 | 2 | version: 0210 or 0220 (hex) |
| 6 | 4 | kind of data: 4120 (hex) spectra, 4122 (hex) pictures |
| 10 | 4 | kind of tag: 4152 (hex) time, 4142 (hex) time and position |
| 14 | 4 | number of elements planned |
| 18 | 4 | number of elements that are really there |
| 22 | 4 or 8 | where the table of places starts |
| next | 4 | number of dimensions of the series |

Then one block for each dimension: its size (4 bytes), the value at the calibrated element and the step between elements (two 8-byte floating-point numbers), the number of the calibrated element (4), the length of a description (4) and its text, the length of the unit (4) and its text.

**Table of places.** First the place of the data of each element, then the place of the tag of each element. Every place is 4 bytes, or 8 in version 0220.

**A picture** (every picture in a file can have its own size)

| Byte | Size | Meaning |
|---|---|---|
| 0 | 8, 8, 4 | across: value at the calibrated pixel, size of a pixel, number of the calibrated pixel |
| 20 | 8, 8, 4 | the same going up |
| 40 | 2 | kind of number |
| 42 | 4 | width |
| 46 | 4 | height |
| 50 | | pixels, row after row, without packing |

**A spectrum** has 8, 8 and 4 bytes for the scale, the kind of number at byte 20, the number of values at byte 22 (4 bytes) and the values from byte 26.

| Kind | Number |
|---|---|
| 1, 2, 3 | whole number without sign, 1, 2 or 4 bytes |
| 4, 5, 6 | whole number with sign, 1, 2 or 4 bytes |
| 7, 8 | floating point, 4 or 8 bytes |
| 9, 10 | complex number, 8 or 16 bytes |

**A tag** is its kind (2 bytes) and the time in seconds since the start of 1970 (4 bytes). The kind with a position has two 8-byte floating-point numbers more, x and y.

## Open questions and notes

- openNCEM turns each picture upside down after reading: the first row in the file is the bottom one.
- The readers disagree about the table of places when a series was stopped early. The description gives it as many entries as elements were planned. openNCEM reads only as many as there are elements.
- They also disagree about tags: openNCEM takes 4 bytes for the kind, so that its time starts at byte 4 and not at byte 2.
- With places of 4 bytes a file cannot grow beyond a few gigabytes; the newer version removes this limit.
- Settings of the microscope are in a second file with the ending `.emi`. Its layout was not looked at.

## Sources

- Date: no source
- [TIA format](https://web.archive.org/web/2013/http://www.microscopy.cen.dtu.dk/~cbb/info/TIAformat/index.html)
- [openNCEM: `ser.py`](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/ser.py)
- [Gwyddion: `tiaser.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/tiaser.c)
