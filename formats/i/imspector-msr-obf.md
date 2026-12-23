---
id: imspector-msr-obf
name: "Imspector MSR / OBF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["msr", "obf"]
mime_types: []
platforms: []
developers: []
first_released: "~2005"
date_basis: "unsourced estimate"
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

# Imspector MSR / OBF

Formats of Imspector, a program for light microscopes. OBF holds the measured data. MSR is the program's own file: it is built like OBF, with extra data that only Imspector understands.

## How to recognise it

Files begin with `OMAS_BF`, a line feed and `FF FF`.

## Versions and variants

The file has a version number. The makers say that older and newer programs can read each other's files. A still older format, `.dbl`, came before OBF.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels, plain or packed with zlib |
| the makers' OmasIo library | reads and writes OBF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Imspector documentation: file format](https://imspectordocs.readthedocs.io/en/latest/fileformat.html)

## Samples

None recorded yet.

## Original software

- Imspector, Windows (not looked for)

## Related formats

- [Imspector DBL](../i/imspector-dbl.md): the format before these

## Technical specification

From the makers: little-endian. A header points to the first stack of data. Each stack has its own header, which begins with `OMAS_BF_STACK`. It has the number of dimensions, the size of each, the kind of number, the packing, and the place of the next stack.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Imspector documentation: file format](https://imspectordocs.readthedocs.io/en/latest/fileformat.html)
- [Bio-Formats: OBFReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/OBFReader.java)
