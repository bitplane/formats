---
id: image-file-list-ifl
name: "3D Studio image file list (IFL)"
also_known_as: ["IFL", "Image File List"]
kinds: ["animation", "texture"]
extensions: ["ifl"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
first_released: "<=1997"
date_basis: "sourced limit: the change log of the game Descent 3 speaks of its reader for these files in February 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# 3D Studio image file list (IFL)

A list of picture files that together make an animation, as plain text. 3D Studio Max, later called 3ds Max, takes such a list where a single picture could stand, so a sequence of pictures can move on the surface of a model. The game Descent 3 loads its animated pictures from the same lists. The pictures themselves are not inside.

## How to recognise it

By the ending `.ifl`. It is a text file with the name of a picture file on each line. There is no signature. Other formats use the same ending, among them fonts of Lotus Impress and IncrediFlash animations.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 3ds Max | makes and reads the lists; it has an "IFL Manager" for them |
| [Descent 3](https://github.com/DescentDevelopers/Descent3) | loads them as animated pictures; the source is public |

## Documentation

- [Descent 3: `vclip.cpp`](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/Descent3/vclip.cpp): the reader
- [3ds max 4 Workshop](https://archive.org/details/3dsmax4workshopd0000loos): a book with a chapter that makes and edits a list. Only the lines that the search of archive.org shows were read

## Samples

None recorded yet.

## Original software

- [3ds max 4.2](https://archive.org/details/3ds-max-4.2original)

It was not opened for this page.

## Related formats

- [3D Studio scene (3DS, PRJ, MLI)](../0-9/3d-studio-3ds.md): the models of the same program
- [Descent 3 texture (OGF)](../d/descent-3-ogf.md): the pictures of Descent 3

## Technical specification

This is what the reader in Descent 3 does.

- Each line names one picture. The pictures follow one another in the order of the lines.
- A line is skipped if a semicolon or a space is one of its first two characters.
- A line is also skipped if it does not begin with a letter or a digit.
- A name without a folder is looked for in the folder of the list.

## Open questions and notes

- The Descent 3 source also has code for a line `$TIME=`, but an earlier test skips such lines.
- Whether 3ds Max allows a number of frames after a name was not found in an opened source.
- Whether the older 3D Studio for DOS used such lists was not checked.

## Sources

- [Descent 3: `vclip.cpp`](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/Descent3/vclip.cpp)
- [3ds max 4 Workshop](https://archive.org/details/3dsmax4workshopd0000loos)
