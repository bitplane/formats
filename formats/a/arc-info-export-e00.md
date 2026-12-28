---
id: arc-info-export-e00
name: "Arc/Info export file (E00)"
also_known_as: ["Esri ArcInfo Interchange File", "AVCE00"]
kinds: ["vector", "raster", "scientific or geospatial"]
extensions: ["e00", "e01", "e02"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Esri"]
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
needs: ["date", "samples", "documentation"]
---

# Arc/Info export file (E00)

A text file that carries a whole [Arc/Info coverage](../a/arc-info-coverage.md), with its tables, from one computer to another. It can also hold a grid of heights. Esri regarded the format as its own secret, but as plain text it was soon worked out by others.

## How to recognise it

The first line starts with `EXP`, two spaces and `0` or `1`. The rest of the line is the path of the file when it was made. The next line names the first section, for example `ARC  2` or `GRD  2`. The last line starts with `EOS`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| not packed | plain lines | format study |
| partly packed | runs of spaces and the line ends are coded | E00compr source |
| fully packed | numbers are coded too | E00compr source |

A large export is split into `.e00`, `.e01`, `.e02` and so on.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the coverage sections, not packed files. Grids were read by a driver that has moved to the gdal-extra-drivers project |
| E00compr | unpacks and packs; library and command |
| SAGA GIS | imports E00 files, using E00compr |
| FME | commercial converter; reads and writes, also packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Arc/Info Export (E00) Format Analysis, updated by Daniel Morissette, 2000](http://avce00.maptools.org/docs/v7_e00_cover.html): every section with examples; the first author isn't known
- [E00compr](http://avce00.maptools.org/e00compr/index.html): library for packed files
- [e00read.c](https://github.com/OSGeo/gdal-extra-drivers/blob/ffe0c44714a491eb90ba82d8df74f621ac6003e7/src/e00grid/e00read.c): the unpacking as code
- [e00griddataset.cpp](https://github.com/OSGeo/gdal-extra-drivers/blob/ffe0c44714a491eb90ba82d8df74f621ac6003e7/src/e00grid/e00griddataset.cpp): the grid section
- [FME page on coverages and E00](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/e00/e00.htm): split files and packing options

## Samples

None recorded yet.

## Original software

- [ARC/INFO 7.0.2 for the DECstation](https://archive.org/details/esri-arcinfo-702-for-the-decstation): disc images, also with PC ARC/INFO 3.4.2, the documentation and sample data
- [ArcView GIS 3.0](https://archive.org/details/1996-arcview-gis-30): 1996, for Windows; a program of the same maker

None of them was opened for this page.

## Related formats

- [Arc/Info coverage](../a/arc-info-coverage.md): the folder this file is made from
- [Arc/Info ASCII Grid](../a/arc-info-ascii-grid.md): a simpler text form for grids
- [Arc/Info generate file](../a/arc-info-generate.md): plain coordinate lists

## Technical specification

Lines are at most 80 characters. Columns have fixed widths and numbers may touch each other, so read by position and don't split at spaces. A number with 4-byte precision takes 14 characters, such as `-1.0000000E+02`. One with 8-byte precision takes 21, and 24 inside tables.

After the `EXP` line come the coverage sections, then the tables. Each section starts with three letters and `2` (short numbers) or `3` (long numbers). Most end with a line of −1 and six zeros.

| Section | Content |
|---|---|
| `ARC` | for each line: seven whole numbers (number, user's number, from-node, to-node, left area, right area, number of points), then the points, two on a text line or one with long numbers |
| `CNT` | for each area: number of labels, centre X and Y, then the labels, eight on a text line |
| `LAB` | for each point: user's number, area number, X, Y; then the point twice more |
| `PAL` | for each area: number of arcs, box, then arc, node and neighbouring area, two arcs on a text line. A negative arc runs backwards. Arc 0 separates a hole |
| `TOL` | tolerances: type, state, value |
| `TXT`, `TX6`, `TX7` | lettering: counts, position, height and text |
| `SIN` | index; normally only `EOX` |
| `LOG` | history of commands, ends with `EOL` |
| `PRJ` | map projection as key words, ends with `EOP` |
| `RXP`, `RPL` | regions made of several areas |
| `IFO` | the tables, ends with `EOI` |

`TX6`, `TX7`, `RXP` and `RPL` have named parts and end with the line `JABBERWOCKY`.

A table starts with a line of fixed columns: name (characters 0 to 31), `XX` if it was a file of its own (32), number of fields (34), the number with deleted fields (38), record length (42), number of records (46). One line for each field follows, with name (0), size (16), start (21), type (34) and place in the order (65). The records follow, with every field at a fixed width.

**Grid.** The section `GRD  2` starts with these lines:

1. columns (10 characters), rows (10), type (2 characters: 1 whole numbers, 2 floating point), value for "no data" (21)
2. cell width and height
3. smallest X and Y
4. largest X and Y

Then the cells, five on a line at 14 characters each, from the top row down. Each row is filled up to a multiple of five.

**Packing.** After the `EXP` line, the packed text is cut into lines of 79 or 80 characters that have no meaning. So the line ends are dropped first. Then:

| Code | Meaning |
|---|---|
| `~}` | end of an unpacked line |
| `~`, space, character | spaces; their number is the character's code minus 32 |
| `~~`, `~-` | the characters `~` and `-` |
| `~`, a character from `!` to `z`, digits | a number |

For a number, take the first character's code minus 33 and call it n. n mod 15 is the place of the decimal point: the point stands after that many digits, and 0 means no point. (n div 15) mod 3 tells about the exponent: 0 none, 1 `E+`, 2 `E-`. If n is 45 or more, the number of digits is odd. Each character after it stands for two digits: its code minus 33. If that gives 92, the next character's code minus 33 is added, so 92 to 99 take two characters. The number ends at a space or a `~`. If the count of digits is odd, the last digit is dropped. With an exponent, `E+` or `E-` is put in front of the last two digits.

The space that ends a number belongs to the text. A `~` that ends a number starts the next code if a space or `}` follows. Otherwise it is only an end mark and is dropped, and the character after it is plain text.

## Open questions and notes

- The number after `EXP` doesn't show reliably whether the file is packed: files with `EXP  1` exist that are not. E00compr looks at the first text line instead. It takes the file as packed if that line has 79 or 80 characters and a `~`.
- After a `PAL  3` section, a line with two zeros follows the line of −1.
- No grid section with long numbers (`GRD  3`) was known to the writers of the grid reader.

## Sources

- Date: no source
- [Arc/Info Export (E00) Format Analysis, updated by Daniel Morissette, 2000](http://avce00.maptools.org/docs/v7_e00_cover.html)
- [E00compr](http://avce00.maptools.org/e00compr/index.html)
- [e00read.c](https://github.com/OSGeo/gdal-extra-drivers/blob/ffe0c44714a491eb90ba82d8df74f621ac6003e7/src/e00grid/e00read.c)
- [e00griddataset.cpp](https://github.com/OSGeo/gdal-extra-drivers/blob/ffe0c44714a491eb90ba82d8df74f621ac6003e7/src/e00grid/e00griddataset.cpp)
- [FME page on coverages and E00](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/e00/e00.htm)
