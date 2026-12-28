---
id: asda-2-jbm
name: "Asda 2 model (JBM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["jbm"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2006"
date_basis: "sourced limit: the date of model files in a copy of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "date"]
---

# Asda 2 model (JBM)

Models of the online game Asda 2.

## How to recognise it

Not known. The plug-in reads the first 4 bytes as a mark but doesn't compare them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_Asda2_jbm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Asda2_jbm.py)

## Samples

From the Arabic edition:

- [`Itm1_n_00_bow_01_00.jbm`](https://archive.org/download/asda-2-arabic/Asda2%20Arabic.zip/Asda2%20Arabic%2Fdata%2FItem%2FModel%2FItm1_n_00_bow_01_00.jbm) (12,212 bytes)
- [`Itm1_n_00_bow_00_00.jbm`](https://archive.org/download/asda-2-arabic/Asda2%20Arabic.zip/Asda2%20Arabic%2Fdata%2FItem%2FModel%2FItm1_n_00_bow_00_00.jbm) (15,776 bytes)
- [`ch1_m_00_hair039_00_00_0.jbm`](https://archive.org/download/asda-2-arabic/Asda2%20Arabic.zip/Asda2%20Arabic%2Fdata%2FCharacter%2FModel%2Fmodel%2Fch1_m_00_hair039_00_00_0.jbm) (10,576 bytes)
- [`ch1_f_00_hair040_00_00_0.jbm`](https://archive.org/download/asda-2-arabic/Asda2%20Arabic.zip/Asda2%20Arabic%2Fdata%2FCharacter%2FModel%2Fmodel%2Fch1_f_00_hair040_00_00_0.jbm) (37,750 bytes)

## Original software

- [Asda 2](https://archive.org/details/asda2client20110728), GamesCampus, July 2011, Windows, installer, English
- [Asda 2](https://archive.org/details/asda-2-arabic), Windows, Arabic
- [Asda 2](https://archive.org/details/ClientAsda2), Windows, 2.3 GB

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4 | not known |
| 8 | 4 | number of meshes |
| 12 | 40 | not known |
| 52 | 4 | number of materials |
| 56 | 324 | not known |
| 380 | 56 | name of the model |
| 436 | 76 | 19 floating-point numbers |
| 512 | 16 | four numbers, not known |

Then come the names of the materials, 32 bytes each, and a header of 668 bytes for each mesh:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 40 | not known |
| 40 | 4 | number of corner points |
| 44 | 4 | number of triangles |
| 48 | 460 | not known |
| 508 | 32 | name of the mesh |
| 540 | 128 | not known |

After the headers stand the data of the meshes. For each mesh: the indices, 2 bytes each, three for a triangle; the corner points, 44 bytes each; 12 unknown bytes for each corner point. In a corner point the position is first, the normal at byte 12, the texture coordinates at byte 28.

## Open questions and notes

- The plug-in doesn't connect the meshes with the materials.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.
- The maker is still to find. The first game, Asda Story, is by MaxOn Soft; the source doesn't say who made the second

## Sources

- [`fmt_Asda2_jbm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_Asda2_jbm.py)
- Date: [Asda 2, Arabic](https://archive.org/details/asda-2-arabic)
- [Wikipedia: Asda Story](https://en.wikipedia.org/wiki/Asda_Story)
