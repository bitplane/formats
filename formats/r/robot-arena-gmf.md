---
id: robot-arena-gmf
name: "Robot Arena model (GMF)"
also_known_as: ["Gabriel model format", "GMI", "GMA"]
kinds: ["3D model or scene"]
extensions: ["gmf"]
mime_types: []
platforms: ["Windows"]
developers: ["Gabriel Interactive"]
first_released: "<=2002"
date_basis: "sourced limit: [Gabriel Max Exporter 3.0](https://www.maxplugins.de/max4.php?page=7&range=Import+%2F+Export&sort=Author), 11 September 2002"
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

# Robot Arena model (GMF)

3D models and scenes of Gabriel Interactive, used in Robot Arena (2001) and Robot Arena 2: Design and Destroy (2003). A file holds shapes, materials, cameras and lights, and also what the physics program Havok needs.

## How to recognise it

A binary file begins with `GMI` and then the byte `03`. A text file begins with `GMA`, a new line and `*GABRIEL_ASCIIEXPORT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenRobotArena2](https://github.com/Shima33/OpenRobotArena2/tree/fcd8044a5bacc5e67e91febe0dc62ae5adffb194) (Python, C++) | a new engine for the second game; reads the binary form, and its Python tool can write it out in the style of the text form |
| [ra2-rs](https://github.com/house-of-vanity/ra2-rs/blob/f7afe6f3faadd7af99329a78b599aa67a6602ef2/docs/GMI_FORMAT.md) (Rust) | reads version 3 of the binary form |
| [PyRA2](https://sourceforge.net/projects/pyra2/files/PyRA2/PyRA2-0.1.1/) (Python) | a library for the files of the second game, from 2003 |

## Documentation

- [OpenRobotArena2: list of block types](https://github.com/Shima33/OpenRobotArena2/blob/fcd8044a5bacc5e67e91febe0dc62ae5adffb194/docs/gmf_type_ids.md) and [layout of the physics blocks](https://github.com/Shima33/OpenRobotArena2/blob/fcd8044a5bacc5e67e91febe0dc62ae5adffb194/docs/gmf_format.md)
- [OpenRobotArena2: gmf_parser.py](https://github.com/Shima33/OpenRobotArena2/blob/fcd8044a5bacc5e67e91febe0dc62ae5adffb194/Engine/tools/gmf_parser.py): a reader for the whole file
- [ra2-rs: GMI_FORMAT.md](https://github.com/house-of-vanity/ra2-rs/blob/f7afe6f3faadd7af99329a78b599aa67a6602ef2/docs/GMI_FORMAT.md), in Russian: the header, the blocks, and mistakes made by the original exporter
- [TrID definitions, letter G](https://mark0.net/soft-trid-deflist-g.html): the first bytes of both forms
- [PyRA2 0.1.1](https://sourceforge.net/projects/pyra2/files/PyRA2/PyRA2-0.1.1/): the package holds a text called "GMF file format analysis". It was not opened for this page

## Samples

None recorded yet.

## Original software

- [Robot Arena (2001), disc image](https://archive.org/details/robot-arena-2001), and [another copy](https://archive.org/details/robot-arena).
- [Robot Arena 2, version 1.4](https://archive.org/details/robot-arena-2v-1.4). Changed copy: its description says it is version 1.3 with the parts of the computer's robots made available to the player. No unchanged copy was found.
- [Manual of Robot Arena 2](https://archive.org/details/ROBOT_ARENA_2).
- [Gabriel Max Exporter 3.0](https://www.maxplugins.de/max4.php?page=7&range=Import+%2F+Export&sort=Author), a plug-in for 3ds Max that writes the files, 11 September 2002.

None of them was opened for this page.

## Related formats

- [Freelance metafile](../f/freelance-metafile.md), [Gamma Fax GMF](../g/gamma-fax-gmf.md) and [Glopus Map File (GMF)](../g/glopus-map-file.md): other formats with the same ending

## Technical specification

Numbers are little-endian. A string is a 32-bit length and then its bytes, with a zero at the end that counts in the length.

**Header.** `GMI`, then four 32-bit numbers: the version (3), the type of model, 0 and 15. The type is 1 in Robot Arena 2. A reader takes 2 or 3 as a sign of the first game.

**Blocks.** Each block begins with three 32-bit numbers. The first is the type. The sources call the other two a version and a second version, or flags and a length. The lengths written by the original exporter are sometimes wrong, so a reader can't rely on them to skip a block.

| Type | What it holds |
| --- | --- |
| 1 | the scene |
| 18, 2 | list of objects, object |
| 16, 17 | mesh, position of the object |
| 4, 5 | camera, light |
| 7, 8 | list of materials, material |
| 14, 15 | list of textures, texture |
| 21 | point where parts are joined |
| 24, 25 | mesh and box used for collisions |
| 30 to 33 | rigid bodies for the physics |
| 42, 44, 46 to 49, 53 | joints and dampers |
| 51 | pairs that don't collide |

## Open questions and notes

- The names of the physics types were read out of the program of Robot Arena 2 by the author of OpenRobotArena2.

## Sources

- [OpenRobotArena2: list of block types](https://github.com/Shima33/OpenRobotArena2/blob/fcd8044a5bacc5e67e91febe0dc62ae5adffb194/docs/gmf_type_ids.md)
- [layout of the physics blocks](https://github.com/Shima33/OpenRobotArena2/blob/fcd8044a5bacc5e67e91febe0dc62ae5adffb194/docs/gmf_format.md)
- [OpenRobotArena2: gmf_parser.py](https://github.com/Shima33/OpenRobotArena2/blob/fcd8044a5bacc5e67e91febe0dc62ae5adffb194/Engine/tools/gmf_parser.py)
- [ra2-rs: GMI_FORMAT.md](https://github.com/house-of-vanity/ra2-rs/blob/f7afe6f3faadd7af99329a78b599aa67a6602ef2/docs/GMI_FORMAT.md)
- [TrID definitions, letter G](https://mark0.net/soft-trid-deflist-g.html)
