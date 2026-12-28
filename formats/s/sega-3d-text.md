---
id: sega-3d-text
name: "SEGA 3D (Sega Saturn model as text)"
also_known_as: ["S3D"]
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "Sega Saturn"]
developers: ["Sega"]
first_released: "<=1995"
date_basis: "sourced limit: Sega's description, dated 8 August 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "software that opens it", "second reader"]
---

# SEGA 3D (Sega Saturn model as text)

A 3D model for Sega Saturn games as a text file. It lists the points and faces of each model, the look of each face, the order in which the models hang on each other, and the light.

## How to recognise it

The words `SEGA 3D` at the start of a text file.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found. Any text editor shows the text.

## Documentation

- [SEGA 3D file specifications](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_s3d.htm), Sega's description of 1995, translated from Japanese by machine
- `3DEdit.pdf` in `Saturn.zip` of [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): Sega's manual for SEGA 3D Editor 1.72US, in English, made in February 1996. It shows how the program is used, not the layout of the files.

## Samples

- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev), a copy of a disc for makers of games. In its `Saturn.zip`: `SAMPLE2/SEGA3D_1/3D/DOLPHIN.3D`, `SAMPLE2/SEGA3D_2/3D/CUBE.3D`, `SAMPLE2/SEGA3D_3/3D/OPA.3D` and `SBL6/SEGABIN/S3DTO3DT/TESTDATA/TEST.3D`. `CUBE.3D` is a plain text and starts as described.

## Original software

Sega's 3D tools for the Saturn.
- The same disc has DOS programs that turn the text into data for a game: `TOOL/S3D2SGL.EXE` and `SBL6/SEGABIN/BIN/S3DTO3DT.EXE`, by their names.
- The same disc has a Macintosh archive `GRAPHICS.sit` of 5.2 MB, which most likely holds Sega's graphic tools. It was not opened for this page.

## Related formats

- [SG3D (Sega Saturn model)](../s/sega-saturn-sg3d.md) is the binary model format of the Windows tools.

## Technical specification

The file is a row of sections with braces. The header must come first.

| Section | Content |
|---|---|
| `model name { ... }` | the number of points and the list of them, then the number of faces and the list of them |
| `slips name { ... }` | for older tools: the names of the materials for the faces of a model, in order |
| `material name { ... }` | for older tools: how a face is drawn |
| `object name { ... }` | how the models hang on each other |
| `light { ... }` | directions of the lights, as vectors of length 1 |
| `attribute name { ... }` | how each face of a model is drawn, one group in braces per face |

In `model`, a point is written as `(x, y, z), (nx, ny, nz)`, its place and its normal. A face is `(v0, v1, v2, v3), (Nx, Ny, Nz), (Zpos)`: the numbers of its points clockwise, its normal, and `AVE`, `MIN` or `MAX` for sorting by the middle, the nearest or the farthest point. A triangle has the same number for the last two points.

In `object`, each model is followed by its scale, its rotation in degrees, its shift and three unused zeros, and then by its children in braces.

A `material` or `attribute` group has these lines:

| Word | Meaning |
|---|---|
| `type` | one or more of `NULL`, `FLAT`, `TEXT` (texture), `GOUR` (Gouraud shading), `MESH`, `TRAN` (half see-through) and `SHAD` (half brightness), joined by a vertical bar |
| `texture` | file name of the texture, in quotes |
| `color` | colour of 2 bytes: a set top bit, then 5 bits each of blue, green and red. An `attribute` has a second one with the light worked in |
| `gouraud` | in `material` only, not used |
| `gour_color` | in `attribute` only: red, green and blue for each of the four corners |
| `direction` | which corner of the texture lies at which point; `0,1,2,3` is the normal way, other orders flip it or turn it by 90 degrees |
| `zsort` | in `attribute` only: `AVE`, `MIN` or `MAX` |

## Open questions and notes

- No second reader was seen.

## Sources

- [SEGA 3D file specifications](https://www.infochunk.com/saturn/segahtml_en/grph/frm/mac_s3d.htm)
- [Sega Saturn Dev Documentation and Utilities](https://archive.org/details/satrun_dev): the list of files, one sample and the manual
