---
id: rtrace-scn
name: "RTrace SCN"
also_known_as: ["SCeNe format"]
kinds: ["3D model or scene"]
extensions: ["scn"]
mime_types: []
platforms: ["Unix", "DOS"]
developers: ["António Costa"]
first_released: "<=1992"
date_basis: "sourced limit: `LOGO.SCN` on the disc of PC Graphics Unleashed is dated 20 March 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# RTrace SCN

SCN is the scene language of RTrace, a ray tracer by António Costa. He made it because the older format of the program, [SFF](../r/rtrace-sff.md), is hard to write by hand. The program SCN2SFF turns SCN files into SFF.

## How to recognise it

A text file without a signature. Typical words at the start of a line are `eye`, `look`, `fov`, `light point`, `surface matte` and `group`. A comment runs from `;`, `#` or `%` to the end of the line.

The ending `.scn` is taken from the names of the programs. Many other formats use it.

## Versions and variants

The author's description is of version 1.5.

## What opens it

| Program | What it does |
|---|---|
| SCN2SFF | turns SCN into SFF for RTrace |

This comes from the maker's description. No files have been opened to test it.

## Documentation

- [SCN.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRTRACE%2FSCN.TXT): "The SCN ray-tracing format, Version 1.5", by António Costa, 1993, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [PC Graphics Unleashed](https://archive.org/details/pc-graphics-unleashed): `PC Graphics Unleashed.iso`, folder `CH18/RTRACE`, the files `BALLS.SCN`, `CSG.SCN`, `H2SO4.SCN`, `LOGO.SCN` and `VITAM_A1.SCN`. They were not opened

## Original software

- RTrace for DOS, May 1994, with SCN2SFF and other converters, in [PC Graphics Unleashed](https://archive.org/details/pc-graphics-unleashed) (1994): `PC Graphics Unleashed.iso`, folder `CH18/RTRACE`
- `GRAPHIC/RTRAC800.ZIP` (905,608 bytes, September 1992), and its source in `RTSRC800.ZIP`, in [Collection of Tools and Utilities](https://archive.org/details/collection-of-tools-and-utilities) (1995): `Collection of Tools and Utilities.iso`

None of them was opened for this page.

## Related formats

- [RTrace SFF](../r/rtrace-sff.md): the older format, which RTrace itself reads
- [SCENE (Paul Bourke)](../s/scene-paul-bourke.md) and [Softimage scene](../s/softimage-scene-scn.md): other formats with the ending `scn`

## Technical specification

Whole numbers and fractions can be replaced by a calculation in round brackets, with functions such as `sin()` and `sqrt()`. A colour is three numbers, a name such as `white`, or `mono` and one number. The file may go through a preprocessor such as cpp or m4 first.

| Word | What follows | If missing |
|---|---|---|
| `eye` or `from` | place of the camera | 5 0 0 |
| `look` or `at` | point looked at | 0 0 0 |
| `up` | direction that is up | 0 1 0 |
| `fov` or `angle` | angle of view across, and perhaps down, in degrees | 22.5 |
| `background` | colour | light blue |
| `ambient` | colour of the light from everywhere | 0.1 0.1 0.1 |

**Lights:** `light`, then a kind.

| Kind | Values |
|---|---|
| `point` | place, colour. A negative colour means that the light does not get weaker with distance. |
| `directional` | direction, colour |
| `spot` | place, direction, colour, angle (45), factor for the edge (1) |
| `extended` | place, colour, radius, samples |

**Surfaces:** `surface` alone, or with one of the kinds `strauss`, `matte`, `plastic`, `metal`, `dielectric` and `glass`, then a colour and values. A surface holds for the objects after it. `refraction` sets the index of refraction.

**Objects.** Values of its own, such as a surface or a movement, can stand after the word for the object; then `data` comes before the numbers.

| Word | Values |
|---|---|
| `sphere` | centre, radius |
| `box`, `cube` | centre, sizes or one size |
| `cone`, `cylinder` | top, base, radius |
| `cone truncated` | top and its radius, base and its radius |
| `wedge` | three points, depth |
| `tetra` | four points |
| `prism`, `pyramid` | depth, number of corners, corners |
| `torus` | outer and inner radius, two angles, perhaps two numbers of samples (16 8) |
| `text3d file` | name of a file with the text |
| `disc`, `ring` | centre, normal, one or two radii |
| `patch` | 12 points |
| `polygon` | number of corners, corners |
| `triangle`, `quadrangle` | three or four points |
| `triangle normal` | three times a point and its normal |

The word `open` after a closed shape leaves out its lids. `patch`, `polygon` and `triangle normal` can take their data from another file with the word `file`.

**Groups.** `group` … `ungroup` share surface and movement. `csg union`, `csg intersection` or `csg subtraction` with `begin`, `csg next` and `csg end` join two parts. `list begin` … `list end` makes one object of several, which open shapes need inside `csg`.

**Movement:** `transform` with `none`, `scale`, `translate`, `rotate x`, `rotate y`, `rotate z`, `rotate` and an axis, or `general` and a matrix. `texture` takes the same words for the pattern on an object. Patterns have names such as `checkers`, `marble`, `wood`, `bump` and `ripples`.

## Open questions and notes

- The Encyclopedia of Graphics File Formats has only the description, not the programs.

## Sources

- [SCN.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRTRACE%2FSCN.TXT)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- [PC Graphics Unleashed](https://archive.org/details/pc-graphics-unleashed), list of its files
- [Collection of Tools and Utilities](https://archive.org/details/collection-of-tools-and-utilities), list of its files
