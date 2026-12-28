---
id: code-v-int
name: "Code V INT"
also_known_as: ["Code V interferogram data", "Code V grid data"]
kinds: ["scientific or geospatial"]
extensions: ["int"]
mime_types: []
platforms: []
developers: ["Optical Research Associates", "Synopsys"]
first_released: "<=2011"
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

# Code V INT

Text files with the measured shape or effect of a lens or mirror, for the optical design program Code V. Optical Research Associates made it; Synopsys bought the firm in 2010. A grid file is a picture: one whole number for each point. Other files of the same kind hold a few coefficients instead.

## How to recognise it

The file is text. Lines that start with `!` are comments. The first other line is a title, and the next one starts with `GRD` for a grid. The extension is `.int`.

## Versions and variants

Files with `ZFR` in place of `GRD` hold Zernike coefficients, which describe a shape by numbers and not by points.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads grids |
| [prysm](https://github.com/brandondube/prysm/blob/5008f47803af6ff69eed474fca049456076e4a7d/prysm/io.py) | reads and writes grids |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [codevfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/codevfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [io.py](https://github.com/brandondube/prysm/blob/5008f47803af6ff69eed474fca049456076e4a7d/prysm/io.py), the reader and writer of prysm

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The maker's page on Code V could not be read.

## Related formats

None known.

## Technical specification

From the sources of Gwyddion and prysm. After the title comes one line with words and numbers:

`GRD a b SUR WVL 0.6328 SSZ 1000 NDA 32767`

| Word | Contents |
|---|---|
| `GRD` | followed by the two sizes of the grid |
| `SUR`, `WFR`, `FIL` | the values are the shape of a surface, a wavefront or an intensity |
| `THV`, `BIR`, `CAO` | thickness of a coating, birefringence, or direction of the crystal axis |
| `WVL` | followed by the wavelength in micrometres |
| `NNB` | a setting without a number |
| `SSZ` | followed by the value that stands for one wavelength |
| `NDA` | followed by the value of points without data |
| `XSC` | followed by a factor for the width |

The rest of the file holds one whole number for each point, in the range of 16 bits, with spaces or line ends between them. The first number is the top left corner. A value divided by the `SSZ` number gives the shape in wavelengths.

## Open questions and notes

The readers do not agree on the sizes after `GRD`. Gwyddion takes the first as the width, and prysm takes it as the number of rows. Without `NDA`, Gwyddion treats 32767 as a point without data. prysm writes `NDA -32768`, and expects the word when it reads.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.26 (2011)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [codevfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/codevfile.c)
- [io.py](https://github.com/brandondube/prysm/blob/5008f47803af6ff69eed474fca049456076e4a7d/prysm/io.py)
- [Wikipedia: Synopsys](https://en.wikipedia.org/wiki/Synopsys): the maker of Code V
