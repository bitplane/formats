---
id: bd-pathway-exp
name: "BD Pathway experiment"
also_known_as: ["Experiment.exp"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["exp"]
mime_types: []
platforms: ["Windows"]
developers: ["BD Biosciences"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# BD Pathway experiment

A plate recorded with the BD Pathway, a microscope of BD Biosciences that photographs many small wells one after the other. It is a folder, not a file: settings as small text files, and one folder of TIFF pictures per well.

## How to recognise it

The folder has a file named exactly `Experiment.exp`, and folders whose names start with `Well `. In the TIFF pictures the field "Software" starts with `MATROX Imaging Library`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads the whole folder; other viewers can open the single TIFF pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats, `BDReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/BDReader.java): the files, the settings used and the names of the pictures
- [Bio-Formats, BD Pathway](https://bio-formats.readthedocs.io/en/latest/formats/bd-pathway.html): ending and maker

## Samples

None recorded yet.

## Original software

Not found. The microscope's program is AttoVision. It and the microscope were looked for in the titles and the full text of archive.org, which has only papers that name them.

## Related formats

None known.

## Technical specification

All settings files are text with `[Section]` lines and `name=value` lines.

| File | Used from it |
|---|---|
| `Experiment.exp` | section `General`: `Dyes`, the number of dyes. `Dyes`: their names, under 1, 2, 3 … `Camera`: `BitdepthUsed`, `BinX`, `BinY`. `Geometry`: `Name`, the lens. `Image`: `Montaged`, `TilesX`, `TilesY` |
| `*.plt` | section `PlateType`: `Brand`, `Description`, `Wells` (96 = 8 × 12, 384 = 16 × 24) |
| `*.xyz` | section `Z1Axis`: `Z1AxisEnabled`, `Z1AxisMode`, `Z1AxisValue`. If the first two are 1, the number of heights is the third value + 1 |
| `DYE.dye` | one per dye, section `Numerator`: `Emission`, `Excitation`, `Exposure`, `Gain`, `Offset` |
| `*RoiSummary.txt` | the measured areas |

Other files of the folder have the endings `drt`, `geo`, `ltp`, `ffc`, `afc`, `mon`, `mac`, `bmp`, `roi` and `adf`.

**Pictures**: in the folder `Well A01` and so on, TIFF files whose names start with the dye and end in ` - n` and six digits. Bio-Formats puts them in the order: heights first, then times, then dyes. If `Montaged` is 1, one TIFF holds `TilesX` × `TilesY` places of the well side by side.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats, `BDReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/BDReader.java)
- [Bio-Formats, BD Pathway](https://bio-formats.readthedocs.io/en/latest/formats/bd-pathway.html)
- AttoVision: [a paper of 2012](https://archive.org/details/pubmed-PMC3324846) with "AttoVision v1.6.1", found by the full-text search
