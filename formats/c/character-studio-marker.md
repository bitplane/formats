---
id: character-studio-marker
name: "Character Studio marker file (CSM)"
also_known_as: ["CSM"]
kinds: ["animation"]
extensions: ["csm"]
mime_types: []
platforms: ["Windows"]
developers: ["Discreet"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "versions"]
---

# Character Studio marker file (CSM)

Recorded movement as plain text: for every frame the positions of the markers that were stuck to a person. Character Studio, the addition for figures in 3D Studio MAX, reads such files and works out from them how the joints have to turn.

## How to recognise it

Text with keywords that start with a dollar sign, such as `$firstframe`, `$order` and `$points`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Autodesk 3ds Max | reads the files in Character Studio |
| Assimp | open library; reads the positions as a movement of points |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Autodesk: formats of Character Studio](https://help.autodesk.com/cloudhelp/2022/ENU/3DSMax-Character-Animation/files/GUID-F77B03E5-268C-4DBF-B3B5-D1713336549A.htm)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/CSM/CSMLoader.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Character Studio Biped motion (BIP)](../c/character-studio-biped-motion.md): the finished movement of the figure
- [BVH (Biovision Hierarchy)](../b/bvh-biovision-hierarchy.md): movement stored as angles instead of positions

## Technical specification

| Keyword | What follows |
|---|---|
| `$firstframe` | number of the first frame |
| `$lastframe` | number of the last frame |
| `$rate` | frames per second |
| `$order` | the names of the markers, separated by spaces |
| `$points` | the rest of the file: one line per frame |

A line under `$points` has the number of the frame and then x, y and z for each marker, in the order of the names. If a marker couldn't be seen, the word `DROPOUT` stands in place of its numbers. `$order` has to come before `$points`.

## Open questions and notes

The layout is taken from Assimp's reader only. It skips keywords it doesn't know. Autodesk says that the full description is a file `csm.rtf` among the samples of 3ds Max; it wasn't opened for this page.

## Sources

- [Autodesk: formats of Character Studio](https://help.autodesk.com/cloudhelp/2022/ENU/3DSMax-Character-Animation/files/GUID-F77B03E5-268C-4DBF-B3B5-D1713336549A.htm)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/CSM/CSMLoader.cpp)
