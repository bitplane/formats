---
id: psi-ops-smsh
name: "Psi-Ops: The Mindgate Conspiracy mesh (SMSH)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["smsh"]
mime_types: []
platforms: ["Windows"]
developers: ["Midway"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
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

# Psi-Ops: The Mindgate Conspiracy mesh (SMSH)

Meshes of the game Psi-Ops: The Mindgate Conspiracy. A mesh can't be read alone: its corner points lie in another file of the same archive.

## How to recognise it

No mark. The file begins with six floating-point numbers that give a box around the mesh.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | shows the mesh when the whole archive is open |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [Viewer_W32_ESPX_SMSH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_W32_ESPX_SMSH.java)

## Samples

None recorded yet.

## Original software

- [Psi-Ops: The Mindgate Conspiracy](https://archive.org/details/psi-ops-pc) (Midway, 2004, Windows)
- [Psi-Ops, another copy](https://archive.org/details/psi-ops-the-mindgate-conspiracy.-7z) (Windows)
- [Psi-Ops, prototype of 30 January 2004](https://archive.org/details/PsiOpsTheMindgateConspiracyJan302004prototype) (PlayStation 2)

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes unless stated otherwise. Positions count from the start of the archive, not of the file.

**Head:** the box (24 bytes), position of the materials, number of parts, position of the parts, position of the skeleton, and an unknown number.

**Part**

| Order | Field |
|---|---|
| 1 | 0 |
| 2 | bytes per corner point, 56 |
| 3 | index of the material |
| 4 | not known |
| 5 | number of indices |
| 6 | length of the corner points in bytes |
| 7 | position of the record that says where the corner points are |
| 8 | position of the indices |
| 9 | not known |
| 10 | index of a bone |
| 11 | position of a list of bone indices |

The record named in field 7 has three unknown numbers and the position of the data in the other file. The indices have 2 bytes and form a triangle strip. A corner point has the position, the normal (3 floating-point numbers each), 24 bytes that are not needed for the shape, and the texture coordinates (2 floating-point numbers).

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Psi-Ops:_The_Mindgate_Conspiracy>
- [Viewer_W32_ESPX_SMSH.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_W32_ESPX_SMSH.java)
