---
id: two-worlds-2-vdf
name: "Two Worlds and Two Worlds II model (VDF)"
also_known_as: ["NTF", "Node Tree Format", "Two Worlds material (MTR)"]
kinds: ["3D model or scene"]
extensions: ["vdf", "mtr"]
mime_types: []
platforms: ["Windows"]
developers: ["Reality Pump"]
first_released: "<=2007"
date_basis: "sourced limit: the year of the first game, Two Worlds"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Two Worlds and Two Worlds II model (VDF)

Models of the role-playing games Two Worlds and Two Worlds II. A file is a tree of groups with named fields; a mesh is a group with the fields `Vertexes` and `Faces`.

## How to recognise it

The file begins with the bytes `9F 99 66 F6` (hexadecimal). In the models of Two Worlds II that Game Extractor accepts, `02` follows, the mark of a first group.

## Versions and variants

- **Two Worlds** (2007) and **Two Worlds II** use the same tree of groups and fields. The numbers of the groups are described differently, see below.
- Files with `_LOD` at the end of the name hold a version of the model with less detail.
- **MTR** files describe a material in the same kind of tree.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the meshes of Two Worlds II |
| Two Worlds VDF toolkit | converts the models of the first game to OBJ and back, and has an add-on for Blender |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`VDF_FORMAT.md`](https://github.com/MedievalDev/Two-Worlds-VDF-In-Export-Tool/blob/04236130b34f8d8d4420e10306a10abc6b76ff7d/TW1_VDF_Toolkit/VDF_FORMAT.md): description of the files of the first game, part of the toolkit; see also its [readme](https://github.com/MedievalDev/Two-Worlds-VDF-In-Export-Tool/blob/04236130b34f8d8d4420e10306a10abc6b76ff7d/README.md)
- Game Extractor: [Viewer_WD_WD_VDF.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WD_WD_VDF.java); the archive reader [Plugin_WD_WD.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_WD_WD.java) names the game

## Samples

None recorded yet.

## Original software

- [Two Worlds, demo](https://archive.org/details/2w-demo-multiligual), Reality Pump, Windows, several languages (1,385,762,431 bytes)
- [Two Worlds: Epic Edition](https://archive.org/details/two-worlds-epic-edition-usa), 2008, Windows, disc image
- [Two Worlds SDK](https://archive.org/details/two-worlds-sdk), Windows: the tools for making additions to the game, with documents and source models

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The mark takes 4 bytes. After it comes a list of entries, each with a first byte: 1 for a field, 2 for a group. A length of 4 bytes follows, which counts itself and the rest of the entry.

- **Field:** after the length the type (1 byte), the length of the name (4 bytes), the name and the value.
- **Group:** after the length its kind (4 bytes, with a sign), then more entries.

| Type of a field | Value |
|---|---|
| 17 | whole number with sign, 4 bytes |
| 18 | whole number without sign, 4 bytes |
| 19 | floating-point number, 4 bytes |
| 20 | four floating-point numbers; in the field `LPos` four whole numbers |
| 21 | matrix, 16 floating-point numbers |
| 22 | text up to the end of the field |
| 23 | bytes up to the end of the field |

In the first game a group of the kind −254 is a mesh, −253 a material and 5 a locator, a point with a direction. A mesh holds its own material. For Two Worlds II Game Extractor gives the kinds −1 for the first group, 0 for fields and 1 for meshes.

| Field of a mesh | Contents |
|---|---|
| `Name` | name of the part |
| `VertexFormat` | layout of the corner points; 1 is the one described below |
| `NumVertexes` | number of corner points |
| `NumFaces` | number of indices, thus three times the number of triangles |
| `Vertexes` | corner points |
| `Faces` | three indices of 2 bytes for each triangle, starting at 0 |

| Offset in a corner point | Size | Meaning |
|---|---|---|
| 0 | 12 | position, 3 floating-point numbers |
| 12 | 4 | normal: (byte − 128) / 127 for each of x, y and z, and a byte that is not used |
| 16 | 4 | tangent, stored in the same way |
| 20 | 8 | texture coordinates for the picture and the bump map |
| 28 | 8 | texture coordinates for the light map |

A material has the name of a shader (`ShaderName`), up to three textures (`TexS0` the picture, `TexS1` the bump map, `TexS2` the light map) and values such as `SpecColor`, `DestColor` and `Alpha`.

## Open questions and notes

- Game Extractor gives the same 36 bytes for a corner point of Two Worlds II, with the position and the first texture coordinates in the same places. It leaves the other 16 bytes open; that they mean the same as in the first game is likely, but was not checked.
- The kinds of the groups differ between the two descriptions. No file was opened to see whether the games differ or one of the readers is wrong.

## Sources

- Date: <https://en.wikipedia.org/wiki/"Two_Worlds_(video_game)">
- [Viewer_WD_WD_VDF.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WD_WD_VDF.java)
- [Plugin_WD_WD.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_WD_WD.java)
