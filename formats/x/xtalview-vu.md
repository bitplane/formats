---
id: xtalview-vu
name: "XtalView vector file (VU)"
also_known_as: ["VU", "xfit vu file"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["vu"]
mime_types: []
platforms: ["Unix", "Linux"]
developers: ["Duncan McRee"]
first_released: "<=1993"
date_basis: "sourced limit: [Practical protein crystallography](https://archive.org/details/practicalprotein0000mcre), 1993"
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

# XtalView vector file (VU)

Coloured lines in space, to be shown beside a protein model in Xfit. Xfit is the program in the package XtalView for building such models. The lines can be axes, a skeleton of the molecule or anything else.

## How to recognise it

Plain text with seven values on each line. There is no heading.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Coot](https://github.com/pemsley/coot/tree/6ef989b25b0acede78cb173e98739067991556a3) (free, open source) | shows the lines |
| XtalView | shows, makes and converts the files |

## Documentation

- [Practical protein crystallography](https://archive.org/details/practicalprotein0000mcre), 1993, by the author of XtalView: Xfit takes "vu" files, with vectors or lines
- [Coot's reader](https://github.com/pemsley/coot/blob/6ef989b25b0acede78cb173e98739067991556a3/python/coot_utils.py), function `read_vu_file`
- [XtalView at the San Diego Supercomputer Center](http://web.archive.org/web/20011220115925/http://www.sdsc.edu:80/CCMS/Packages/XTALVIEW/xtalview.html)
- [XtalView's manual pages, contents](http://web.archive.org/web/20011220115925/http://www.sdsc.edu/CCMS/Packages/XTALVIEW/XV1TOC.html): `cvtvu`, `grinchbones` and `urf2xfit` change or make `.vu` files

## Samples

None was found.

## Original software

XtalView was given out by e-mail, free for work without profit. No saved copy was found.

## Related formats

- [Protein Data Bank format (PDB)](../p/protein-data-bank-pdb.md): the model of the protein itself

## Technical specification

Each line is one stroke:

| Values | Meaning |
|---|---|
| 1 to 3 | x, y, z of the start |
| 4 to 6 | x, y, z of the end |
| 7 | colour |

## Open questions and notes

None recorded yet.

## Sources

- [Practical protein crystallography](https://archive.org/details/practicalprotein0000mcre)
- [Coot's reader](https://github.com/pemsley/coot/blob/6ef989b25b0acede78cb173e98739067991556a3/python/coot_utils.py)
- [XtalView at the San Diego Supercomputer Center](http://web.archive.org/web/20011220115925/http://www.sdsc.edu:80/CCMS/Packages/XTALVIEW/xtalview.html)
- [XtalView's manual pages, contents](http://web.archive.org/web/20011220115925/http://www.sdsc.edu/CCMS/Packages/XTALVIEW/XV1TOC.html)
