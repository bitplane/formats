---
id: optovue-oct
name: "Optovue OCT raw file"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["oct"]
mime_types: []
platforms: []
developers: ["Optovue"]
first_released: ""
date_basis: "the reader gives no date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software", "documentation", "second reader"]
---

# Optovue OCT raw file

Raw scan of an Optovue machine for eyes: floating-point values without a header. A text file with the same name gives the sizes.

## How to recognise it

- No signature. A `.txt` file of the same name with lines such as `Scan Length` and `Eye Scanned` lies beside it.
- [Bioptigen](../b/bioptigen-oct.md) files with the same ending start with A5 A7 7D 0C.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OCT-Converter](https://github.com/marksgraham/OCT-Converter) | Python library that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [poct.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/poct.py), OCT-Converter's reader; the layout comes from it alone

## Samples

None recorded yet.

## Original software

Not found. The machine writes the files. The titles of archive.org were searched for the maker's name. The web archive's index has no saved program from optovue.com.

## Related formats

- [Bioptigen OCT file](../b/bioptigen-oct.md), [Topcon OCT file (FDA, FDS)](../t/topcon-fda-fds.md), [Heidelberg E2E file](../h/heidelberg-e2e.md), [Zeiss Cirrus OCT raw cube (IMG)](../z/zeiss-cirrus-img.md): files of other OCT machines

## Technical specification

The `.oct` file holds 32-bit floats, in the byte order of the reading machine as far as OCT-Converter is concerned. The values of one depth column follow each other. Then comes the next column, and slice follows slice.

The text file is read line by line:

| Line contains | Meaning |
| --- | --- |
| `Window Height` | Values in a column |
| `Scan Length` | Columns in a slice |
| `Scan Usage`, on the line after `Scan Length` | Number of slices |
| `Eye Scanned` | `OD` right, `OS` left |
| `Video Width`, `Video Height`, `Physical video width`, `Physical video Height` | Give the pixel size |
| `BitCount` | Not used by the reader |

OCT-Converter turns each slice by 90 degrees to the left. So the first value of a column is the lowest pixel.

## Open questions and notes

- The text file may list several scans. OCT-Converter reads each of them from the start of the file, which can only be right for the first one.

## Sources

- [poct.py](https://github.com/marksgraham/OCT-Converter/blob/407dc0e2983fac8056c6c101c277dbf3c08e4aa0/oct_converter/readers/poct.py)
