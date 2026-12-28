---
id: survex-3d
name: "Survex 3D image file (3D)"
also_known_as: ["Survex .3d", "Survex 3D Cavern"]
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["3d"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Olly Betts", "Survex project"]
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
needs: ["date", "samples"]
---

# Survex 3D image file (3D)

A cave as a drawing of lines in space. The program Survex works out the shape of a cave from measurements and writes this file, which its viewer Aven shows from every side.

## How to recognise it

From version 3 on it starts with the text `Survex 3D Image File`, a line end (`0A`), and the version, such as `v8`, with another line end.

## Versions and variants

| Mark | Survex |
|---|---|
| `v0.01`, `Bv0.01`, `bv0.01`, `v2` | the oldest files, described only by the code that reads them |
| `v3` | 0.97 to 1.0.40 |
| `v4` | 1.1.0 to 1.1.3 |
| `v5` | 1.1.4 to 1.1.10 |
| `v6` | 1.1.11 to 1.1.14 |
| `v7` | 1.1.15 to 1.2.6 |
| `v8` | from 1.2.7 |

## What opens it

| Program | What it does |
|---|---|
| Survex with its viewer Aven (Windows, macOS, Linux, free) | the original program, reads all versions and turns them into other formats |

## Documentation

- [Survex 3D file format, version 8](https://survex.com/docs/3dformat.htm)
- [Older versions of the format](https://survex.com/docs/3dformat-old.htm)
- [Survex, source code](https://github.com/ojwb/survex/tree/d785a2935ab0677aea791e16d9365fe3b6ea0a79)

## Samples

None recorded yet.

## Original software

- [Survex](https://survex.com/)

## Related formats

- [Survex survey data (SVX)](../s/survex-svx.md): the measurements it is made from
- [Therion cave survey (TH, TH2)](../t/therion.md): another cave program
- Other formats with the same ending: [Unreal vertex mesh (_d.3d, _a.3d)](../u/unreal-vertex-mesh.md), [CAD-3D object file](../c/cad-3d-object.md), [DANCAD3D drawing](../d/dancad3d-drawing.md)

## Technical specification

Version 8. Numbers are 32-bit, low byte first, with sign. Lengths are in centimetres.

| Part | Content |
|---|---|
| line 1 | `Survex 3D Image File` |
| line 2 | `v8` |
| line 3 | title, coordinate system and separator of the levels in names, with a zero byte between them |
| line 4 | `@` and the time in seconds since 1970 |
| 1 byte | flags; bit 7 marks a cave drawn as an extended elevation |
| the rest | items, ended by a zero byte |

Items start with a code byte:

| Code | Meaning |
|---|---|
| `00` to `04` | style of the survey that follows |
| `0F` | move to x, y, z |
| `10` to `13` | date, in days since the start of 1900 |
| `1F` | errors of a loop |
| `30` to `33` | cross-section of a passage |
| `40` to `7F` | line to x, y, z; the low bits are flags |
| `80` to `FF` | label with a position; the low bits are flags |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Survex 3D file format, version 8](https://survex.com/docs/3dformat.htm)
- [Older versions of the format](https://survex.com/docs/3dformat-old.htm)
- [Survex, source code](https://github.com/ojwb/survex/tree/d785a2935ab0677aea791e16d9365fe3b6ea0a79)
