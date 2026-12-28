---
id: surfstand-sdf
name: "Surface Data File (SDF)"
also_known_as: ["BCR SDF", "ISO 25178-71 SDF", "Micromap SDFA"]
kinds: ["scientific or geospatial"]
extensions: ["sdf", "sdfa"]
mime_types: []
platforms: []
developers: []
first_released: "<=2005"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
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

# Surface Data File (SDF)

A simple format for the shape of a surface, which became part of the international standard ISO 25178-71. It comes as text and as binary data with the same fields.

## How to recognise it

The first eight bytes are a version. The first letter is `a` for text and `b` for binary data: `aBCR-1.0`, `bBCR-1.0`, `aISO-1.0`, `bISO-1.0`, `aISO-2.0`, `bISO-2.0`. The extension is `.sdf`.

## Versions and variants

- **BCR-1.0** and **ISO-1.0** have the same layout
- **ISO-2.0** has 4 bytes instead of 2 for the number of points and rows, as surfalize reads it
- **Files from Olympus**: Gwyddion found binary files with `bISO-1.0` that have eight more bytes after the header
- **Micromap SDFA**: the text form with a few more lines about the lens and the camera. The extension is `.sdfa`

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads the 1.0 forms and Micromap SDFA |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/sdf.py) | reads ISO 1.0 and 2.0, writes |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/SDF.py) | reads ISO 1.0. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sdfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sdfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [sdf.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/sdf.py), the reader and writer of surfalize
- ISO 25178-71 is the standard. ISO sells it; it was not read for this page

## Samples

None recorded yet.

## Original software

Not found. SurfStand was looked for by name in the titles of archive.org, and in its full text together with "Huddersfield".

## Related formats

- [Intematix SDF](../i/intematix-sdf.md): another format with the same extension
- [BCR-STM and BCRF](../b/bcr-stm.md): another format with "BCR" in its name

## Technical specification

From the readers above. Numbers are little-endian.

**Binary header**, 81 bytes in the 1.0 forms:

| Offset | Size | Name | Contents |
|---|---|---|---|
| 0 | 8 | | version |
| 8 | 10 | `ManufacID` | maker, text |
| 18 | 12 | `CreateDate` | date as day, month, year, hour, minute: `DDMMYYYYhhmm` |
| 30 | 12 | `ModDate` | date of the last change |
| 42 | 2 | `NumPoints` | points in a row |
| 44 | 2 | `NumProfiles` | number of rows |
| 46 | 8 | `Xscale` | distance of the points in metres, 64-bit floating point like the next three |
| 54 | 8 | `Yscale` | distance of the rows in metres |
| 62 | 8 | `Zscale` | height of one step in metres |
| 70 | 8 | `Zresolution` | resolution in z |
| 78 | 1 | `Compression` | 0 for none |
| 79 | 1 | `DataType` | see below |
| 80 | 1 | `CheckType` | kind of checksum |

| `DataType` | Values | Mark of a bad point, in surfalize |
|---|---|---|
| 0 | 8 bits, unsigned | |
| 1 | 16 bits, unsigned | |
| 2 | 32 bits, unsigned | |
| 3 | 32-bit floating point | lowest number |
| 4 | 8 bits, signed | lowest number |
| 5 | 16 bits, signed | lowest number |
| 6 | 32 bits, signed | lowest number |
| 7 | 64-bit floating point | lowest number |

The values follow the header, row by row.

**Text form**: after the version come the same fields as lines `name = value`, then a line with `*`, the values, another `*` and free text at the end. A bad point is written as `BAD`.

**Micromap SDFA** adds `OBJECTIVEMAG`, `TUBEMAG`, `CAMERAXPIXEL` and `CAMERAYPIXEL`. Gwyddion takes the size of the picture from these.

## Open questions and notes

The readers differ on bad points in the unsigned types: SurfaceTopography takes the highest 16-bit and 32-bit number as the mark, while surfalize does not read these types at all.

## Sources

- [sdfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sdfile.c)
- [sdf.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/sdf.py)
