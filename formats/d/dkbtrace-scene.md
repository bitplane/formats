---
id: dkbtrace-scene
name: "DKBTrace scene"
also_known_as: ["DKB Ray Trace scene description"]
kinds: ["3D model or scene"]
extensions: ["dat"]
mime_types: []
platforms: ["Amiga", "DOS", "classic Mac OS", "Unix", "VMS"]
developers: ["David K. Buck", "Aaron A. Collins"]
first_released: "<=1991"
date_basis: "sourced limit: the press text for version 2.10 in the program's archive speaks of April 14, 1991"
registry_ids:
  just_solve: "DKBTrace scene description"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DKBTrace scene

Scenes for DKBTrace, the free ray tracer by David K. Buck from which POV-Ray grew. A scene is a text file with words in capitals, where each block is closed by its own `END_` word.

## How to recognise it

A text file without a signature. Typical are `VIEW_POINT` … `END_VIEW_POINT`, `OBJECT` … `END_OBJECT`, vectors like `<0 0 1>` without commas, and lines such as `INCLUDE "shapes.dat"`.

The ending `.dat` says nothing, since many programs use it.

## Versions and variants

The papers in the archive of version 2.12 tell what changed:

| Version | Change |
|---|---|
| 2.0 | fog, and `SKY` and `LOOK_AT` for the camera |
| 2.10 | the letter `e` for powers of ten in numbers; several textures over each other; the shapes cut away by `DIFFERENCE` come after the first one (version 1.2 had them the other way round) |
| 2.12 | the last version found |

[POV-Ray](../p/pov-ray-scene.md) later turned the blocks into braces and the capitals into small letters.

## What opens it

| Program | What it does |
|---|---|
| DKBTrace | reads; the original program, source code public |

No other reader was searched for beyond GitHub, where a search for the name found only a copy of the program for OS/2.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual, notes on changes and press text of version 2.12 (compressed tar file)](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/DKB212DC.TAZ), in a collection of old CD-ROMs
- [Source code of version 2.12 (compressed tar file)](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/DKB212SR.TAZ), with the parser `parse.c` and the list of words in `tokenize.c`
- [Just Solve the File Format Problem: DKBTrace scene description](http://fileformats.archiveteam.org/wiki/DKBTrace_scene_description)

## Samples

- [Folder with DKBTrace 2.12](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/): the archive `DKB212DT.TAZ` holds the author's scene files. They were not opened for this page.

## Original software

- [Folder with DKBTrace 2.12](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/), which the author lets everyone pass on

## Related formats

- [POV-Ray scene](../p/pov-ray-scene.md): the successor
- [QRT Ray Tracer bitmap](../q/qrt-ray-tracer-bitmap.md): DKBTrace can write its pictures in this form

## Technical specification

Capital and small letters differ. Comments stand in braces `{ … }` and may contain each other. A vector is three numbers in angle brackets, separated by blanks. By default x points right, y up and z away from the viewer: a left-handed system. A negative x in `RIGHT` makes it right-handed.

| Part | Form |
|---|---|
| Other file | `INCLUDE "name"`, at most 10 in one scene; the name, with its quotes, has up to 40 characters |
| Name for something | `DECLARE Yellow = COLOUR RED 1.0 GREEN 1.0` |
| Colour | `COLOUR` (or `COLOR`), then any of `RED`, `GREEN`, `BLUE`, `ALPHA` with a value from 0 to 1. Alpha 0 is solid, 1 is clear. |
| Camera | `VIEW_POINT` with `LOCATION`, `DIRECTION`, `UP`, `RIGHT` (its length gives the proportions of the picture), perhaps `SKY` and `LOOK_AT` |
| Fog | `FOG`, a colour, a distance, `END_FOG` |
| Object | `OBJECT`, a shape, `TEXTURE` … `END_TEXTURE`, perhaps `BOUNDED_BY` a simpler shape `END_BOUND`, `END_OBJECT` |
| Lamp | an object that contains the word `LIGHT_SOURCE` |
| Group | `COMPOSITE` … `END_COMPOSITE`, with objects and groups in it |

**Shapes.**

| Word | Contents |
|---|---|
| `SPHERE` | centre, radius |
| `PLANE` | the direction it faces, distance from the origin |
| `TRIANGLE` | three corners |
| `SMOOTH_TRIANGLE` | three times a corner and its normal |
| `QUADRIC` | ten numbers A to J, as three vectors and one number |
| `QUARTIC` | 35 numbers in one long vector, for a surface of fourth order |
| `UNION`, `INTERSECTION`, `DIFFERENCE` | two or more shapes |

A `QUADRIC` is the surface A x² + B y² + C z² + D xy + E xz + F yz + G x + H y + I z + J = 0, and is negative inside. (The manual writes "A y²" at the start; the program multiplies A by x².) Ready-made cylinders, cones and so on stand in the file `shapes.dat` that comes with the program, and are used by name: `QUADRIC Cylinder_Y END_QUADRIC`.

**Moving.** `SCALE <x y z>`, `ROTATE <x y z>` and `TRANSLATE <x y z>` can follow a shape, an object or a group, and work in the order in which they are written. `ROTATE` turns round x, then y, then z, in degrees; the fingers of the left hand show the direction. A `SPHERE` can only be scaled by the same amount in all directions. `INVERSE` swaps inside and outside.

**Textures** have a colour or a pattern (`CHECKER`, `MARBLE`, `WOOD`, `BOZO`, `GRANITE`, `AGATE`, `SPOTTED`, `GRADIENT`, `IMAGEMAP` with a GIF, IFF or raw picture), a disturbance of the surface (`WAVES`, `RIPPLES`, `BUMPS`, `DENTS`, `WRINKLES`) and values such as `AMBIENT`, `DIFFUSE`, `REFLECTION`, `REFRACTION`, `IOR`, `PHONG` and `SPECULAR`.

## Open questions and notes

- The source also knows words the manual doesn't list among the shapes, such as `POLYGON`, `REVOLVE` and `SPOTLIGHT`. In version 2.12 the part that reads scenes doesn't use them.
- The first release was not dated here. Wikipedia tells that Buck wrote the program in the 1980s.

## Sources

- [Wikipedia: POV-Ray](https://en.wikipedia.org/wiki/POV-Ray)
- [Manual, notes on changes and press text of version 2.12 (compressed tar file)](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/DKB212DC.TAZ)
- [Source code of version 2.12 (compressed tar file)](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/DKB212SR.TAZ)
- [Just Solve the File Format Problem: DKBTrace scene description](http://fileformats.archiveteam.org/wiki/DKBTrace_scene_description)
