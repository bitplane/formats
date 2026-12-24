---
id: freeship-model
name: "FREE!ship model"
also_known_as: ["FREE!ship binary model"]
kinds: ["3D model or scene"]
extensions: ["fbm", "ftm"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Martijn van Engeland", "V. F. Timoshenko", "Mark Malakanov"]
first_released: "~2005"
date_basis: "copyright year of the first author in the source code"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# FREE!ship model

The hull of a ship or a boat, drawn with FREE!ship, a free program for designing ships. The hull is a coarse net of points and faces that the program rounds off to a smooth surface. The file also holds the sections, notes, results of resistance estimates, a small preview picture and any pictures that the designer drew over.

## How to recognise it

The number 9 in 4 bytes, low byte first, then the text `FREE!ship`.

## Versions and variants

- `.fbm` is the binary file described here. `.ftm` is a text file with the same model.
- The byte after `FREE!ship` is the version. It counts the versions of the program that changed something, not the version number itself:

| Value | Version | Value | Version |
|---|---|---|---|
| 0 | 1.0 | 14 | 2.0 |
| 6 | 1.6 | 16 | 2.1 |
| 9 | 1.8 | 20 | 2.5 |
| 11 | 1.91 | 21 | 2.6 |
| 12 | 1.95 | 22 | 2.7 |

FREE!ship Plus goes on counting from there: 40 is version 3.4 and 43 is version 4.6.2.

## What opens it

| Program | What it does |
|---|---|
| [FREE!ship Plus in Lazarus](https://github.com/markmal/freeship-plus-in-lazarus) | reads and writes all versions; free |
| [ShipCAD](https://github.com/gpgreen/ShipCAD) | reads and writes files up to version 2.6; free, a rewrite in C++ |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FreeShip.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeShip.inc), the order of all parts, and [FreeFileBuffer.pas](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeFileBuffer.pas), how numbers and texts are stored
- [FreeVersionUnit.pas](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeVersionUnit.pas), the list of versions
- [FreeVisibility.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeVisibility.inc), [FreeProjectSettings.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeProjectSettings.inc), [FreeSubdivisionSurface.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeSubdivisionSurface.inc), [FreeSubdivisionLayer.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeSubdivisionLayer.inc), [FreeSubdivisionControlPoint.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeSubdivisionControlPoint.inc), [FreeSubdivisionControlFace.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeSubdivisionControlFace.inc), [FreeIntersection.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeIntersection.inc) and [FreeBackgroundImageData.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeBackgroundImageData.inc), the parts
- [shipcadmodel.cpp](https://github.com/gpgreen/ShipCAD/blob/4d89e1498cbcea7b2c0c6b26aa7c8964b42279cd/ShipCADlib/shipcadmodel.cpp), the same in ShipCAD

## Samples

The [FREE!ship Plus project](https://github.com/markmal/freeship-plus-in-lazarus) has a folder `Ships` with many `.fbm` files.

## Original software

[FREE!ship](https://sourceforge.net/projects/freeship/), later FREE!ship Plus.

## Related formats

- [FBM image](../f/fbm-image.md) is a raster image with the same ending. It has nothing to do with this format.

## Technical specification

Whole numbers have 4 bytes, low byte first. "Float" is a number with a fraction in 4 bytes. A switch is 1 byte, 0 or 1. A text is its length in 4 bytes and then its characters, in a Windows code page. A colour has 4 bytes. A point is 3 floats: x, y, z.

The parts follow each other without gaps or offsets, so a reader has to go through all of them:

| Part | From version |
|---|---|
| text `FREE!ship`, version (1 byte), fineness of the surface (whole number, 0 to 3) | |
| what is shown on the screen | |
| project settings with the preview | |
| net of the hull | |
| stations, buttocks and waterlines: three lists of sections | |
| diagonals: a list of sections | 1.8 |
| markers | 1.91 |
| resistance estimates, two records of 72 and 40 bytes | 2.1 |
| background pictures, flow lines | 2.5 |
| more records for resistance and propellers | 2.7 |
| names of points, edges, faces and curves; points tied to a line | 4.2 |
| groups of points | 4.3 |
| points tied to other points | 4.6.2 |

Each list starts with the number of its items. The two sizes 72 and 40 come from the program's source: they count the filler bytes that the records have in memory. They were not checked against a file.

### What is shown

A whole number (0 = one half of the ship, 1 = both), 10 switches and a float. From 1.95 one switch follows, from 2.1 a float, from 2.2 six switches and from 2.5 one more switch.

### Project settings

| Type | Meaning |
|---|---|
| 2 texts | name of the project, name of the designer |
| 3 floats | length, beam, draft |
| switch | the three sizes have been set |
| 2 floats | density of the water, factor for appendages |
| switch, colour | colour the part under water, and with which colour |
| whole number | 0 = metric, 1 = imperial |
| switch, float | place of the middle section |
| switch | do not check the model |
| 2 texts | remark, file made by |
| whole number, switch | from 2.1: kind of coefficients; a preview follows |
| picture | only if the switch is 1 |
| switch | from 2.3: simplify the sections |
| varies | from 2.5: settings for calculations, with three lists of floats |

A picture is its width, its height and its size in bytes, three whole numbers, and then a complete JPEG file. See [JPEG](../j/jpeg.md).

### Net of the hull

1. Layers: a list. Each has a name, a number, a colour and three switches (visible, both sides, can be unrolled). From 1.8 two switches follow, from 1.91 two floats (density and thickness), from 2.01 a switch and from 2.6 a whole number for see-through colour.
2. The active layer: a whole number.
3. Points: a list. Each has a point, a whole number for its kind (0 = regular, 1 = crease, 2 = dart, 3 = corner) and a switch for "selected". From 1.98 a switch for "locked" follows.
4. Edges: a list. Each has the numbers of its two points and the switches "crease" and "selected".
5. From 1.95, curves: a list. Each has the number of its points, their numbers, and the switch "selected".
6. Faces: a list. Each has the number of its points, their numbers, the number of the layer and the switch "selected".

Points and layers are counted from 0.

### Sections

| Type | Meaning |
|---|---|
| whole number | 0 = free, 1 = station, 2 = buttock, 3 = waterline, 4 = diagonal |
| switch | from 1.91: show the curvature |
| 4 floats | the plane: a, b, c, d |
| switch | the lines below are up to date |
| list | lines |

A line is the number of its points and then the points, each followed by a switch for a corner. From version 1.6 stations, buttocks and waterlines leave out the one coordinate that all points share. It is -d of the plane.

### Background pictures

A whole number for the view (0 = from the front, 1 = from the side, 2 = from above, 3 = perspective), a switch for "visible", the JPEG quality, x and y of the origin, a float for the scale, a whole number for blending, a switch for see-through, the see-through colour, a whole number for its tolerance, and then a picture as above.

## Open questions and notes

- ShipCAD is a rewrite of the same Pascal code, so the two are not independent. A remark in its code says that its files differ from FREE!ship's from byte 118 on.
- The records of later versions were not followed field by field.

## Sources

- Date: [FreeVersionUnit.pas](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeVersionUnit.pas) names 2005 for the first author
- [FreeShip.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeShip.inc)
- [FreeFileBuffer.pas](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeFileBuffer.pas)
- [FreeVisibility.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeVisibility.inc)
- [FreeProjectSettings.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeProjectSettings.inc)
- [FreeSubdivisionSurface.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeSubdivisionSurface.inc)
- [FreeSubdivisionLayer.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeSubdivisionLayer.inc)
- [FreeSubdivisionControlPoint.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeSubdivisionControlPoint.inc)
- [FreeSubdivisionControlFace.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeSubdivisionControlFace.inc)
- [FreeIntersection.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeIntersection.inc)
- [FreeBackgroundImageData.inc](https://github.com/markmal/freeship-plus-in-lazarus/blob/1de17e99fb2b1cc559cdf27c5cafb595a627a641/Units/FreeBackgroundImageData.inc)
- [shipcadmodel.cpp](https://github.com/gpgreen/ShipCAD/blob/4d89e1498cbcea7b2c0c6b26aa7c8964b42279cd/ShipCADlib/shipcadmodel.cpp)
