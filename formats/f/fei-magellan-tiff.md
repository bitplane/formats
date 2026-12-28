---
id: fei-magellan-tiff
name: "FEI SEM images"
also_known_as: ["FEI Magellan", "FEI Helios", "FEI SFEG"]
kinds: ["scientific or geospatial"]
extensions: ["tif"]
mime_types: []
platforms: []
developers: ["FEI"]
first_released: "<=2013"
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

# FEI SEM images

TIFF pictures from the electron microscopes of FEI, with the settings of the microscope in a tag of their own.

## How to recognise it

A TIFF file with the tag 34682 or 34680. The text in it starts with `[User]`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads files with tag 34682, with the size |
| [tifffile](https://github.com/cgohlke/tifffile/blob/dd50937018a11e07a42a8ed966932153947eb9bd/tifffile/tifffile.py) | reads, with all settings of both tags |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [magellan.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/magellan.c), Gwyddion's reader, in a copy of its source on GitHub
- [tifffile.py](https://github.com/cgohlke/tifffile/blob/dd50937018a11e07a42a8ed966932153947eb9bd/tifffile/tifffile.py), the function `read_fei_metadata`

## Samples

None recorded yet.

## Original software

Not found. The program of the microscope writes the files. The titles of archive.org were searched for "Quanta", "xT microscope" and "FEI Company", for programs only.

## Related formats

- [TIFF](../t/tiff.md): the container
- [FEI / Philips SEM IMG](../f/fei-philips-sem-img.md): another picture format of this maker

## Technical specification

From the two readers above. The tag has text like an INI file: names of sections in square brackets, then lines `name=value`.

| Section | Name | Meaning |
|---|---|---|
| `Scan` or `EScan` | `PixelWidth`, `PixelHeight` | size of a point in metres |
| `Detectors` | `Name`, `Mode` | the detector |

A file can have several pictures.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [magellan.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/magellan.c)
- [tifffile.py](https://github.com/cgohlke/tifffile/blob/dd50937018a11e07a42a8ed966932153947eb9bd/tifffile/tifffile.py)
