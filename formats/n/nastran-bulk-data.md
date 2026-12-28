---
id: nastran-bulk-data
name: "Nastran bulk data"
also_known_as: ["NASTRAN input file", "BDF"]
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["bdf", "nas", "fem"]
mime_types: []
platforms: []
developers: ["NASA"]
first_released: "<=1971"
date_basis: "sourced limit: the release of NASTRAN to the public"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Nastran bulk data

The input of NASTRAN, a program that NASA had written in the late 1960s to work out how structures bend, vibrate and expand with heat. The bulk data are the part with the model: grid points, elements such as bars, plates and solids, materials and loads. Each line was once a punched card with 80 columns. Many programs for engineers still write the format to exchange meshes.

## How to recognise it

A text file. The model stands between a line `BEGIN BULK` and a line `ENDDATA`. Lines that begin with `GRID` and with names of elements such as `CTRIA3`, `CQUAD4` or `CHEXA` are typical. Some programs write only the bulk part, without the lines before it.

## Versions and variants

- **NASTRAN-95:** the last version of NASA, now public.
- **Later commercial versions** have more cards. They were not studied for this page.
- Three ways to write a card exist, see below.

## What opens it

| Program | What it does |
|---|---|
| meshio | a Python library that reads and writes the points and the usual elements |
| NASTRAN-95 | NASA has published the source code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bulk data deck](https://github.com/nasa/NASTRAN-95/blob/65e29e9db7b21a02bb42e723afa74fa7635ed765/um/BULK.TXT), section 2.4 of the user's manual of NASTRAN, in the public source of NASTRAN-95
- [_nastran.py](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/nastran/_nastran.py) of meshio: a second reader, and a writer
- [README of NASTRAN-95](https://github.com/nasa/NASTRAN-95/blob/65e29e9db7b21a02bb42e723afa74fa7635ed765/README.md): the history
- [Nastran, at Wikipedia](https://en.wikipedia.org/wiki/Nastran): the history

## Samples

- [Input files of NASTRAN-95](https://github.com/nasa/NASTRAN-95/tree/65e29e9db7b21a02bb42e723afa74fa7635ed765/inp): the folder `inp`, with files such as [`d01000a.inp`](https://github.com/nasa/NASTRAN-95/blob/65e29e9db7b21a02bb42e723afa74fa7635ed765/inp/d01000a.inp)

## Original software

- [NASTRAN-95](https://github.com/nasa/NASTRAN-95/tree/65e29e9db7b21a02bb42e723afa74fa7635ed765) (NASA): the source of NASA's own version, on NASA's page on GitHub

It was not opened for this page.

## Related formats

- [Neutral File Format (NFF)](../n/neutral-file-format.md) and [Gmsh mesh (MSH)](../g/gmsh-mesh.md) also hold meshes for engineers.

## Technical specification

**Fields.** A card has a name and up to nine fields after it.

| Form | How it looks |
|---|---|
| small field | ten fields of 8 columns; the name is in the first, the data are in fields 2 to 9 |
| large field | the name ends with `*`; a line has 8 columns, then four fields of 16 columns, then 8 columns; two lines make one card |
| free field | the fields are separated by commas |

**Continued cards.** A card can go on in the next line. That line begins with `+` (small field) or `*` (large field), and the seven characters after it are the same as those in columns 74 to 80 of the line before. The lines can then be sorted in any order. Readers such as meshio also take the next line without a mark.

**Numbers.** A whole number has no point; a real number must have one. The letter E of an exponent may be left out before a sign: `.7+1` is 7.0. A D in place of the E means double precision. Blank fields have a default value.

**Comments** begin with `$`.

**Grid points and elements**

| Card | Fields after the name |
|---|---|
| `GRID` | number, coordinate system of the position, X1, X2, X3, coordinate system of the movement, blocked directions |
| `CORD2R` | number, system it refers to, then three points: the origin, a point on the z axis and a point in the x–z plane |
| `CROD`, `CBAR` | number, property, two grid points (and more data for a bar) |
| `CTRIA3` | number, property, three grid points, and more |
| `CQUAD4` | number, property, four grid points, and more |
| `CTETRA`, `CPENTA`, `CHEXA` | number, property, 4, 6 or 8 grid points; more points if the edges have a middle point |

The numbers of the grid points and elements are free. They are greater than 0, need not follow one another, and an element refers to the number and not to the place in the file. If the coordinate system of a point is blank or 0, X1, X2 and X3 are x, y, z.

## Open questions and notes

- The names of the elements in the table with 4, 6 and 8 points follow meshio. NASTRAN-95 has older names for some of them.
- meshio knows the endings `.bdf`, `.nas` and `.fem`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nastran>
- [Bulk data deck](https://github.com/nasa/NASTRAN-95/blob/65e29e9db7b21a02bb42e723afa74fa7635ed765/um/BULK.TXT)
- [_nastran.py](https://github.com/nschloe/meshio/blob/b2ee99842e119901349fdeee06b5bf61e01f450a/src/meshio/nastran/_nastran.py)
- [README of NASTRAN-95](https://github.com/nasa/NASTRAN-95/blob/65e29e9db7b21a02bb42e723afa74fa7635ed765/README.md)
- [Nastran, at Wikipedia](https://en.wikipedia.org/wiki/Nastran)
