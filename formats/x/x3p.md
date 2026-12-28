---
id: x3p
name: "X3P (ISO 5436-2, ISO 25178-72)"
also_known_as: ["OpenGPS X3P", "XML 3-D Surface Profile"]
kinds: ["scientific or geospatial"]
extensions: ["x3p"]
mime_types: []
platforms: []
developers: ["OpenGPS"]
first_released: "~2008"
date_basis: "the year in the address of the format's XML namespace"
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

# X3P (ISO 5436-2, ISO 25178-72)

An open exchange format for measured surfaces and profiles, from the OpenGPS project and later an ISO standard. A file is a ZIP archive with a description in XML and the values as a separate file.

## How to recognise it

A ZIP archive that contains `main.xml`. The top element of that file is `ISO5436_2`, with the namespace `http://www.opengps.eu/2008/ISO5436_2`.

## Versions and variants

The element `Revision` names the edition of the standard: `ISO5436 - 2000`, or `ISO25178-72:2017/DAM1` in newer files.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/x3p.py) | reads and writes |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/X3P.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [opengps.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/opengps.c), Gwyddion's reader, in a copy of its source on GitHub
- [x3p.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/x3p.py), the reader and writer of surfalize

## Samples

The example files of the openGPS project, in the tests of a library:

- [`ISO5436-sample1.x3p`](https://github.com/aschet/x3pio/blob/b326855024395896532c0dec621ef1c8704c6a0e/tests/interop_samples/opengps/ISO5436-sample1.x3p) (2,712 bytes)
- [`ISO5436-sample1_bin.x3p`](https://github.com/aschet/x3pio/blob/b326855024395896532c0dec621ef1c8704c6a0e/tests/interop_samples/opengps/ISO5436-sample1_bin.x3p) (2,881 bytes)
- [`ISO5436-sample2.x3p`](https://github.com/aschet/x3pio/blob/b326855024395896532c0dec621ef1c8704c6a0e/tests/interop_samples/opengps/ISO5436-sample2.x3p) (1,793 bytes)
- [`ISO5436-sample4.x3p`](https://github.com/aschet/x3pio/blob/b326855024395896532c0dec621ef1c8704c6a0e/tests/interop_samples/opengps/ISO5436-sample4.x3p) (2,493 bytes)

Real measurements:

- [Sample files of the openGPS project](https://sourceforge.net/projects/open-gps/files/Sample-Files/): a ZIP file by NanoFocus, June 2011. The project says that they are untested
- [NIST Ballistics Toolmark Research Database](https://tsapps.nist.gov/nrbtd/home/dataformat): bullets and cartridge cases as X3P

## Original software

- [openGPS SDK 0.2.261](https://sourceforge.net/projects/open-gps/files/openGPS%20SDK/Win32%20V0.2.261/), October 2009, for Windows

## Related formats

- [Surface Data File (SDF)](../s/surfstand-sdf.md) and [Digital Surf SUR and PRO](../d/digital-surf-sur.md): other formats for measured surfaces

## Technical specification

From the two readers above.

| File in the archive | Contents |
|---|---|
| `main.xml` | the description |
| `md5checksum.hex` | checksum of `main.xml` |
| `bindata/data.bin` | the values. The name is given in `main.xml` |
| `bindata/valid.bin` | which points are valid, if some are not |

`main.xml` has these parts:

- `Record1`: the edition, the kind (`SUR` surface, `PRF` profile, `PCL` cloud of points) and the axes `CX`, `CY` and `CZ`
- `Record2`: date, instrument, comment
- `Record3`: the size (`SizeX`, `SizeY`, `SizeZ`), and either a link to the files with the values or the values themselves as text (`DataList` with one `Datum` per point)
- `Record4`: the name of the checksum file

An axis has a type (`I`: even steps, `A`: every value is stored), a step (`Increment`), an origin (`Offset`) and a kind of number:

| Kind | Meaning |
|---|---|
| `I` | 16-bit whole number |
| `L` | 32-bit whole number |
| `F` | 32-bit float |
| `D` | 64-bit float |

A value in metres is number × step + origin. Numbers in `data.bin` are little-endian; x runs fastest. If the x and y axes have even steps, only z is stored.

`valid.bin` has one bit per point, lowest bit first; 1 means valid.

## Open questions and notes

None recorded yet.

## Sources

- Date: [opengps.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/opengps.c)
- [x3p.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/x3p.py)
