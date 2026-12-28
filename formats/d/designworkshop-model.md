---
id: designworkshop-model
name: "DesignWorkshop model"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["dw"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Artifice"]
first_released: "<=1994"
date_basis: "sourced limit: Macworld of January 1995 names its test of version 1.0 in August 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# DesignWorkshop model

3D models of buildings and furniture from DesignWorkshop, a program for architects, first on the Macintosh. A model is made of blocks, extrusions and other solids, and doors and windows are openings through them.

## How to recognise it

It is plain text. The first line is a single digit, 2 or 4 in the samples, and the second begins with `//`, a tab and the path the file was saved under. The third holds `Number of Objects:`. Older files have no extension.

## Versions and variants

| First line | Seen in | Difference |
|---|---|---|
| 2 | models of 1994 and 1995, from version 1.1 | materials have only a name and a number |
| 4 | the library of version 1.8, on a disc of 2000, and files saved by version 1.8 for Windows | units and settings, saved views, and materials with textures and lights |

## What opens it

DesignWorkshop, and the free DesignWorkshop Lite. No open reader was found.

## Documentation

None found.

## Samples

- 25 pieces of furniture, doors, windows and people in the `3D Library Sampler` of [DesignWorkshop Lite](https://discmaster.textfiles.com/browse/21422/) on DiscMaster
- Three buildings and five libraries from 1994 and 1995 in the DesignWorkshop folder of [Nikkei MAC CD volume 5](https://discmaster.textfiles.com/browse/10373/), among them the Robie House and the Ise shrine

## Original software

- [DesignWorkshop Lite 1.8](https://discmaster.textfiles.com/browse/21422/) for the Macintosh, the same [for Windows](https://discmaster.textfiles.com/browse/16142/) as `DESIGNWORKSHOP_LITE-WIN.EXE`, and [other copies](https://discmaster.textfiles.com/search?q=designworkshop) on DiscMaster

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the samples. All 33 were read to the last line, 1,581 solids in all, and the six that were drawn look right. 13 more drawings with known sizes were made with version 1.8 for Windows, and every visible corner in them is also in the program's own DXF export. The program was not taken apart.

Lines end with CR in files from a Macintosh and with CR LF in files from Windows. Names are in Mac Roman on the Macintosh. Most lines are a word, a colon and a value. Empty lines separate the parts, but they can also be inside an object.

### Axes and units

x grows to the east, **y to the south** and z up. Drawn with y up, a plan comes out as a mirror image, so turn the sign of y round. The program does the same in its DXF export. The corners of a face then run counter-clockwise, seen from outside.

`LengthUnits:` gives the unit and the number of decimals to show, such as `Feet.3`, `Meters.3` or `Inches.2`. All lengths in the file are in that unit, those of the grid and the textures too. After a change of unit in the program, 10 feet is stored as 3.048. The unit in version 2 is not stated. It fits feet.

### Order

1. The three lines at the start. The number of objects counts groups too
2. In version 4, settings such as `LengthUnits:`, the grid, times for a study of the sun, and `Latitude`
3. `numPhases:`, and for each `Phase:` a name and a line with its number and two switches. The first is 1 if it is shown and 0 if it is hidden. The second is 1 as a rule and 0 if it is locked. Phases are used as layers, such as `Roofs` or `People`. `CurrPhase:` is the one for new objects
4. `numMaterials:`, and for each `Material:` a name, its number and, in version 4, its values. In four files the number of materials is 0 and 21 follow, so read on for as long as there are `Material:` lines
5. `GroundColor:`, `SkyColor:` and `ObjectColor:`, each as red, green and blue from 0 to 65535. In version 4 they come before the phases
6. In version 4, a `View:` block for each saved view, if there are any
7. The objects, to the end of the file. A new drawing has none

### Objects

An object begins with `Cube:`, `Extrusion:`, `Polyhedron:` or `Polyline:`. All four have the same parts:

| Line | Contents |
|---|---|
| `Phase:` | number of its phase. In 50 objects it isn't in the list |
| `Mat:` | number of its material |
| `Name:` | name given by the user, mostly empty. In version 2 two empty lines follow |
| `Color:` | red, green and blue, 0 to 65535 |
| `numVerts:` | number of corners, then x, y, z and 1 for each |
| `numEdges:` | number of edges, then two corners for each, counted from 0 |
| `numFaces:` | number of faces, then for each a `numVerts:` line and its corners, one on each line |
| `numOpenings:` | number of openings, then the openings |
| `UVW:` | nine numbers, only on objects that have been turned: the directions of the object's own x, y and z. The corners are already turned, so a reader can leave it alone |

A `Cube` has 8 corners, and needn't be a cube: it can be stretched, sloped or bent out of shape. In an `Extrusion` the second half of the corners is the far end. A `Polyline` has no faces. It is closed if it has as many edges as corners, and open if it has one fewer.

### Openings

    Opening:
    faces: 0 5
    numVerts: 8

An opening goes through a solid from one face to another. The line `faces:` gives the two faces. The first half of its corners lies in the first face and the second half in the other. This is true to 0.02 units for all 403 openings in the samples. `PolyOpening:` is the same with any number of corners. To draw one, cut both faces and add the sides between them.

### Groups

`Group:` is followed by `Previous 9 objects`, and in version 4 by a `Name:` line, which can be empty. It makes a group of what comes before it, and a group counts as one object there. Read this way, each of the 25 files in the library ends as a single group.

### Saved views

    View: North
    3
    ViewType: NorthElevation
    EyePoint: 0 -25 25
    LookPoint: 0 0 25
    ScriptView: 1

The number counts the views from 1. `ViewType:` is `Perspective`, `Plan`, `NorthElevation`, `SouthElevation`, `EastElevation` or `WestElevation` in the samples. Then come the place of the eye and the point it looks at.

### Materials in version 4

`MaterialType:` is `Properties`, `Tiled_Texture`, `Full_Face_Texture`, `Point_Light` or `Spot_Light`. Textures have the name of a picture file and a size, and the picture isn't in the model. Lights are materials too: an object with one becomes a lamp. The names of their settings begin with `kQ3`, as in QuickDraw 3D from Apple.

## Open questions and notes

- `ScriptView`, and how other kinds of view are named
- That y grows to the south was checked with the program in version 4 only. In version 2 it fits the model of the Robie House, which would be a mirror image of the real one otherwise, and the faces run the same way round
- Which character set the Windows version uses
- Notes and pencil lines are not saved in the file

## Sources

- Layout: worked out for this page from the samples on DiscMaster and from drawings made with version 1.8 for Windows, December 2026
- [Macworld, January 1995](https://archive.org/details/MacWorld_9501_January_1995)
