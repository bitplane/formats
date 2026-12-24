---
id: mrc-medical-research-council
name: "MRC (Medical Research Council)"
also_known_as: ["MRC2014", "MRC2000", "CCP4 map"]
kinds: ["scientific or geospatial"]
extensions: ["mrc", "map", "st", "rec", "ali", "mrcs"]
mime_types: []
platforms: []
developers: ["MRC Laboratory of Molecular Biology", "CCP-EM"]
first_released: "1982"
date_basis: "sourced; the year the format was agreed"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MRC (Medical Research Council)

Pictures and three-dimensional density maps from electron microscopes, used to study proteins and cells. It came from the MRC Laboratory of Molecular Biology in England and is looked after by CCP-EM. It is a close relative of the CCP4 map format for crystals.

## How to recognise it

Newer files have `MAP ` at offset 208. Older files may not. The extensions are `.mrc`, `.mrcs` (a stack), `.map`, `.st`, `.ali` and `.rec`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Original | 1982 | Agreed between microscopists and crystallographers | [CCP-EM](https://www.ccpem.ac.uk/mrc-format/) |
| MRC2000 | 2000 | A stamp that gives the byte order; now out of date | [CCP-EM](https://www.ccpem.ac.uk/mrc-format/) |
| MRC2014 (20140) | 2014 | Large review; how to tell stacks from volumes, and more | [CCP-EM](https://www.ccpem.ac.uk/mrc-format/mrc2014/) |
| 20141 | January 2022 | Small changes and clearer text | [CCP-EM](https://www.ccpem.ac.uk/mrc-format/) |

## What opens it

| Program | What it does |
|---|---|
| [mrcfile](https://github.com/ccpem/mrcfile) (Python) | the owner's own library: reads, writes and checks MRC2014 files |
| [IMOD](https://bio3d.colorado.edu/imod/) | reads and writes, with kinds of its own |
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/mrc.html) (Java) | reads real and complex values; skips the extended header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MRC2014](https://www.ccpem.ac.uk/mrc-format/mrc2014/), the full specification by CCP-EM
- [IMOD's description](https://bio3d.colorado.edu/imod/doc/mrc_format.txt), with IMOD's additions
- [MRC on Wikipedia](https://en.wikipedia.org/wiki/MRC_(file_format) (dead link, no archived copy found))

## Samples

None recorded yet.

## Original software

- [mrcfile](https://github.com/ccpem/mrcfile): writes the format

## Related formats

None recorded yet.

## Technical specification

A header of 1,024 bytes, an optional extended header, and then the values, slice by slice. In each slice the lowest row comes first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | width, height and number of slices, 4 bytes each |
| 12 | 4 | kind of values |
| 28 | 12 | grid size |
| 40 | 12 | size in ångström |
| 64 | 12 | which axis is which |
| 76 | 12 | lowest, highest and mean value |
| 92 | 4 | length of the extended header |
| 108 | 4 | version, such as 20140 |
| 208 | 4 | `MAP ` |
| 212 | 4 | byte order |
| 224 | 800 | ten lines of text |

| Kind | Values |
|---|---|
| 0 | 8 bits, signed (older files from IMOD: unsigned) |
| 1, 6 | 16 bits, signed or unsigned |
| 2, 12 | floating-point, 32 or 16 bits |
| 3, 4 | complex numbers |
| 16 | red, green, blue (IMOD only) |
| 101 | 4 bits |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.ccpem.ac.uk/mrc-format/>
- [MRC2014](https://www.ccpem.ac.uk/mrc-format/mrc2014/)
- <https://bio3d.colorado.edu/imod/doc/mrc_format.txt>
- [Bio-Formats: `MRCReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/MRCReader.java)
