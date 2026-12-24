---
id: semper-unf
name: "Semper unformatted file"
also_known_as: ["SEMPER UNF"]
kinds: ["scientific or geospatial"]
extensions: ["unf"]
mime_types: []
platforms: []
developers: []
first_released: "<=2016"
date_basis: "sourced limit: the release notes of HyperSpy, version 1.0.0, which added reading and writing"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "platform"]
---

# Semper unformatted file

Pictures saved by Semper, an image processing system used in electron microscopy, with the "unformatted" output of Fortran. A file holds one picture, which may have several layers.

## How to recognise it

There is no mark at the start. Every record has its length in front and behind, as 32-bit numbers. In the second or third record the 16-bit numbers spell `Semper`.

## Versions and variants

Byte, 16-bit, 32-bit, 32-bit float and complex pixels. According to RosettaSciIO the 32-bit whole numbers were added in August 2008.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/semper.rst) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [semper.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/semper.rst), the notes of RosettaSciIO
- [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/semper/_api.py), the reader and writer, with a long comment on the layout
- [SEMPER: a system for image processing](https://doi.org/10.1016/S0304-3991(79)80044-3), the article on the program (not opened)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From RosettaSciIO's source. No second reader was found. Numbers are little-endian. A record is: length in bytes (4), the data, the same length again (4).

**First record**, 16-bit numbers:

| Number | Contents |
|---|---|
| 1 | columns |
| 2 | rows |
| 3 | layers |
| 4 | class: 1 image, 2 macro, 3 Fourier, 4 spectrum, 5 correlation, 6 undefined, 7 Walsh, 8 position list, 9 histogram, 10 colour table |
| 5 | pixels: 0 byte, 1 16-bit whole number, 2 32-bit float, 3 complex of two 32-bit floats, 4 32-bit whole number |
| 6 | version times 10000, plus 1000 if there is a label record, plus the length of the title |

**Title record**, only if that length is not 0: the text.

**Label record**, only if marked: 256 numbers of 16 bits, each with one byte in it.

| Number | Contents |
|---|---|
| 1 to 6 | `Semper` |
| 7, 8 | columns, high and low byte |
| 9, 10 | rows |
| 11, 12 | layers |
| 13 to 18 | centre column, row and layer |
| 19 | class |
| 20 | kind of pixels |
| 22 to 27 | year less 1900, month, day, hour, minute, second |
| 28 | length of the next item, or 255 |
| 29 to 55 | smallest and largest value: text, or two 32-bit floats if number 28 is 255 |
| 57 to 62 | a third, still higher byte for each of the numbers 7 to 18 |
| 76 to 99 | step and offset for z, y and x as 32-bit floats |
| 100 | length of the title |
| 101 to 244 | title |
| 245 to 256 | units |

Then comes the picture, one record for each row, layer after layer. Rows of byte pixels with an odd width get one more byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of HyperSpy](https://hyperspy.org/hyperspy-doc/current/changes.html)
- [semper.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/semper.rst)
- [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/semper/_api.py)
- [SEMPER: a system for image processing](https://doi.org/10.1016/S0304-3991(79)80044-3)
