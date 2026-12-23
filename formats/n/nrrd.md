---
id: nrrd
name: "NRRD"
also_known_as: ["Nearly Raw Raster Data"]
kinds: ["scientific or geospatial"]
extensions: ["nrrd", "nhdr"]
mime_types: []
platforms: []
developers: ["Gordon Kindlmann", "Teem project"]
first_released: "~1998"
date_basis: "sourced; about 1998, says the format's own description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nrrd"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# NRRD

Blocks of measurements with any number of dimensions, used in science and medicine. A short text header says how to read the numbers that follow. It was made by Gordon Kindlmann for the software library Teem.

## How to recognise it

Begins with the text `NRRD` and a version, such as `NRRD0004`. The extension is `.nrrd`, or `.nhdr` when the numbers are in another file.

Names other tools give it: `Nearly Raw Raster Data`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `NRRD00.01` | about 1998 | The first files | [Teem](https://teem.sourceforge.net/nrrd/format.html) |
| `NRRD0001` | not found | The basic version | [Teem](https://teem.sourceforge.net/nrrd/format.html) |
| `NRRD0002` | not found | Free pairs of names and values | [Teem](https://teem.sourceforge.net/nrrd/format.html) |
| `NRRD0003` | not found | The field `kinds` | [Teem](https://teem.sourceforge.net/nrrd/format.html) |
| `NRRD0004` | not found | Thickness, units, the position in space, and several data files | [Teem](https://teem.sourceforge.net/nrrd/format.html) |
| `NRRD0005` | not found | The field `measurement frame` | [Teem](https://teem.sourceforge.net/nrrd/format.html) |

## What opens it

| Program | What it does |
|---|---|
| [Teem](https://teem.sourceforge.net/nrrd/) and its program `unu` | the owner's own library; reads and writes |
| Gwyddion | reads and writes, with some limits |
| Bio-Formats | reads; refuses some kinds of packing |
| [abydos](http://snisurset.net/code/abydos/) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Definition of NRRD file format](https://teem.sourceforge.net/nrrd/format.html), Teem: the specification
- [Wikipedia: Nrrd](https://en.wikipedia.org/wiki/Nrrd)

## Samples

- [dexvert samples: nrrd](https://sembiance.com/fileFormatSamples/image/nrrd/)

## Original software

None recorded yet.

## Related formats

- [NIfTI](../n/nifti-1.md): another format for medical scans
- [Netpbm](../p/pbm-pgm-ppm.md): the description compares the two; a simple NRRD header says the same as a PPM header

## Technical specification

The first line is the signature. Then come lines like `sizes: 3 640 480`. Every file must have the kind of number (`type`), the number of dimensions, their sizes and how the data is written (`encoding`). Lines with `:=` are free notes, and lines with `#` are remarks.

An empty line ends the header, and the data follows. If the header names a `data file`, the numbers are in that file.

## Open questions and notes

None recorded yet.

## Sources

- [dexvert: `src/format/image/nrrd.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nrrd.js)
- Date: <https://teem.sourceforge.net/nrrd/format.html>
- <https://en.wikipedia.org/wiki/Nrrd>
- [Gwyddion: file formats](http://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Bio-Formats: NRRD](https://bio-formats.readthedocs.io/en/stable/formats/nrrd.html)
- [abydos: supported formats](http://snisurset.net/code/abydos/supported.html)
