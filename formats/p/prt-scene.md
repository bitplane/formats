---
id: prt-scene
name: "PRT ray tracer scene"
also_known_as: ["PRT input file", "prt parallel raytracer scene", "Parallel Ray Trace"]
kinds: ["3D model or scene"]
extensions: ["dat"]
mime_types: []
platforms: ["Unix"]
developers: ["Kory Hamzeh"]
first_released: "1990"
date_basis: "sourced: the author's description of version 1.0 has the copyright year 1990"
registry_ids:
  just_solve: "PRT scene description"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PRT ray tracer scene

Scenes for prt, a ray tracer by Kory Hamzeh that shares its work among several computers. The format began as the [Neutral File Format](../n/neutral-file-format.md) and got more shapes.

## How to recognise it

A text file without a signature. It begins with five lines that start with `from`, `at`, `up`, `angle` and `resolution`. The two examples in the author's archive end in `.dat`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| prt and rt | read; the original programs, source code public |

The archive also has a program `nffconv` that turns [NFF](../n/neutral-file-format.md) files into this format. No other reader was found; the name is too short for a useful search.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Archive of release 1.01 (LHA)](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/PRT/PRT.LHA): the description is the file `FORMAT`, the reader is `input.c`
- [The author's introduction to release 1.01](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/PRT/PRT.TXT)
- [The description on Paul Bourke's site](https://paulbourke.net/dataformats/prt/), which lacks everything after the polygons
- [PRT.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPRT%2FPRT.TXT): the author's description of version 1.0, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [Encyclopedia of Graphics File Formats: PRT](https://www.fileformat.info/format/prt/egff.htm)
- [ArchiveTeam wiki: PRT scene description](http://fileformats.archiveteam.org/wiki/PRT_scene_description)

## Samples

- [Archive of release 1.01 (LHA)](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/PRT/PRT.LHA), with two example scenes that were not opened for this page

## Original software

- [Archive of release 1.01 (LHA)](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/PRT/PRT.LHA)

## Related formats

- [Neutral File Format (NFF)](../n/neutral-file-format.md): the format it comes from
- [MTV ray tracer bitmap](../m/mtv-ray-tracer-bitmap.md): the pictures prt writes, according to the author the same form as that of the MTV ray tracer

## Technical specification

One statement per line. A line that starts with `#` is a comment. The program takes in at most 254 characters per line, and a wrong word only gives a warning. Coordinates are right-handed.

| Word | What follows |
|---|---|
| `from`, `at`, `up` | three numbers each: the eye, the point looked at, the direction that is up |
| `angle` | angle of view in degrees |
| `resolution` | width and height of the picture |
| `light` | position of a lamp. Lamps must stand before all shapes. |
| `background` | red, green, blue, then a letter that must be there but has no use yet: the description asks for `y`, the author's converter writes `n` |
| `surface` | 19 numbers, see below. It holds for all shapes after it. |
| `cone` | nothing; the next line has the centre and radius of the base, the one after it the centre and radius of the top. It also serves as a cylinder. |
| `sphere` | centre, radius |
| `hsphere` | centre, radius, thickness of the wall: a hollow sphere |
| `polygon` | number of corners, then one corner per line, against the clock when seen from the front. The corners lie in one plane, and the first two edges form a convex corner. |
| `ring` | centre, two more points of the plane, outer radius, inner radius |
| `quadric` | centre; next line the smallest and largest corner of a box; then two lines with five numbers each, a to j |
| `instance` … `end_instance` | a name; the shapes between the two form a group that is not drawn itself. At most 64 groups, not inside each other. |
| `instance_of` | name of a group and the place to put it |

The numbers of `surface`, in this order:

| Numbers | Meaning |
|---|---|
| 3 | colour of mirrored light, normally 1 1 1 |
| 1 | how much is mirrored, 0 to 1 |
| 3 | colour of light that passes through, normally 1 1 1 |
| 1 | how much passes through, 0 to 1 |
| 3 | colour in full shadow |
| 3 | colour in light |
| 3 | colour of the highlight, normally 1 1 1 |
| 1 | sharpness of the highlight, higher is smaller |
| 1 | index of refraction |

The description doesn't say what a to j mean. The program calculates a x² + 2b xy + 2c xz + 2d x + e y² + 2f yz + 2g y + h z² + 2i z + j = 0.

## Open questions and notes

- The description says that `angle` runs from the centre of the top row to the centre of the bottom row. The program does something else: half the height of the view is the tangent of the whole angle divided by √2.
- The description prints `sphere` as the word for hollow spheres too. The program wants `hsphere`.
- The program reads the centre of a `quadric`, but the part that computes the surface doesn't use it.

## Sources

- [Archive of release 1.01 (LHA)](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/PRT/PRT.LHA)
- [The author's introduction to release 1.01](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/PRT/PRT.TXT)
- [The description on Paul Bourke's site](https://paulbourke.net/dataformats/prt/)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- [Encyclopedia of Graphics File Formats: PRT](https://www.fileformat.info/format/prt/egff.htm)
- [ArchiveTeam wiki: PRT scene description](http://fileformats.archiveteam.org/wiki/PRT_scene_description)
