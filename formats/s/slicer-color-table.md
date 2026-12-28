---
id: slicer-color-table
name: "3D Slicer colour table (CTBL)"
also_known_as: ["Slicer color table", "Color table file", "Color procedural file"]
kinds: ["scientific or geospatial"]
extensions: ["ctbl", "txt", "csv", "tsv"]
mime_types: []
platforms: ["Linux", "macOS", "Windows"]
developers: ["3D Slicer"]
first_released: ""
date_basis: "no source"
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

# 3D Slicer colour table (CTBL)

A text file that gives colours and names to the values of a medical picture, for example red to every point that belongs to an artery.

## How to recognise it

The first line begins with `# Color table file` or `# Color procedural file`.

## Versions and variants

- Table with single colours (`.ctbl`, `.txt`)
- Scale with colours in between (`.txt`, `.ctbl`)
- Table with columns that have names (`.csv` with commas, `.tsv` with tabs), in newer versions

## What opens it

| Program | What it does |
|---|---|
| [3D Slicer](https://www.slicer.org/) | reads and writes it. Its source code is open |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- 3D Slicer, [Colors](https://slicer.readthedocs.io/en/latest/developer_guide/modules/colors.html): description with examples
- 3D Slicer, [vtkMRMLColorTableStorageNode.cxx](https://github.com/Slicer/Slicer/blob/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Libs/MRML/Core/vtkMRMLColorTableStorageNode.cxx): code of reader and writer

## Samples

- [21 tables that come with 3D Slicer](https://github.com/Slicer/Slicer/tree/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Base/Logic/Resources/ColorFiles), all `.txt`, for example `GenericAnatomyColors.txt` and `Viridis.txt`
- [Tests of 3D Slicer](https://github.com/Slicer/Slicer/tree/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Libs/MRML/Core/Testing/TestData): `ColorTest.ctbl`, `ColorTest.csv` and six more `.csv` files, some with mistakes on purpose
- Examples in the description

## Original software

- [3D Slicer](https://www.slicer.org/), free, for Windows, macOS and Linux

## Related formats

- [NRRD](../n/nrrd.md), a picture format of the same program

## Technical specification

Lines that begin with `#` are the head or remarks. Empty lines are skipped.

**Table.** A line for each colour, separated by spaces: number, name, red, green, blue, opacity. The colours go from 0 to 255.

- Spaces in a name are written as `_`. An empty name is a single `_`.
- Numbers may be missing. Values under 0 or over 255 are set to these limits.

**Scale.** A line for each point: value, red, green, blue. Here the colours go from 0.0 to 1.0.

**CSV.** The first line has the names of the columns:

| Column | Meaning |
| --- | --- |
| `LabelValue` | number, 0 is the background |
| `Name` | name, can be missing |
| `Color_R`, `Color_G`, `Color_B` | 0 to 255 |
| `Color_A` | opacity, 255 if missing |
| `Category_…`, `Type_…`, `TypeModifier_…`, `Region_…`, `RegionModifier_…` | what the part is, after medical lists. Each has three columns with the endings `CodingScheme`, `CodeValue` and `CodeMeaning` |

Texts with a comma stand between quotation marks. There can't be a quotation mark in a text.

## Open questions and notes

- The reader warns if no colour value is over 1, because the file was then probably written with 0.0 to 1.0 by mistake.

## Sources

- Date: no source
- Platforms: [Wikipedia: 3D Slicer](https://en.wikipedia.org/wiki/3D_Slicer)
- [Colors](https://slicer.readthedocs.io/en/latest/developer_guide/modules/colors.html)
- [vtkMRMLColorTableStorageNode.cxx](https://github.com/Slicer/Slicer/blob/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Libs/MRML/Core/vtkMRMLColorTableStorageNode.cxx)
