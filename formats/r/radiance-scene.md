---
id: radiance-scene
name: "Radiance scene description"
also_known_as: ["Radiance scene", "RAD"]
kinds: ["3D model or scene"]
extensions: ["rad"]
mime_types: []
platforms: ["Unix"]
developers: ["Greg Ward", "Lawrence Berkeley National Laboratory"]
first_released: "<=1985"
date_basis: "sourced limit: the first release of Radiance"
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

# Radiance scene description

Radiance computes how light falls in rooms and buildings. Its scene files are text. They list surfaces, the materials they are made of, and patterns that change the materials.

## How to recognise it

The file has no signature. Its statements have a typical shape: a line with three words, then three lines that each start with a number of values. An example is `void plastic red`, `0`, `0`, `5 .7 .05 .05 .05 .05`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Radiance | the renderer itself, free, with source code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of Radiance 3.1, on Paul Bourke's site](https://paulbourke.net/dataformats/rad/rad31.html)
- [SCENE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRADNCE%2FSCENE.TXT) and [MATERIAL.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRADNCE%2FMATERIAL.TXT) and [TUTORIAL.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRADNCE%2FTUTORIAL.TXT): the scene language, the materials and a tutorial, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [Folders `MODELS` and `OBJECTS`](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/RADIANCE/RADIANCE/PUB/) of an old Radiance collection. The files were not opened

## Original software

Old copies on a CD of graphics files. They were not opened:

- [NEXTRAD.LHA](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/RADIANCE/NEXTRAD.LHA)
- [RAD386.ZIP](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/RADIANCE/RAD386.ZIP)

## Related formats

- [Radiance HDR](../r/radiance-hdr.md): the pictures that Radiance makes
- [Materials and Geometry Format (MGF)](../m/mgf-materials-and-geometry-format.md): a simpler exchange format by the same author

## Technical specification

**One statement:**

| Line | Contents |
|---|---|
| 1 | modifier, type, name |
| 2 | number of texts, then the texts |
| 3 | number of whole numbers, always 0 |
| 4 | number of fractions, then the fractions |

White space divides the values, so a statement can also use fewer or more lines. The modifier is the name of an earlier statement or `void`. For a surface, it is the material.

**Other statements.** `modifier alias name other` gives a second name. A line that starts with `!` is a command: Radiance runs it and reads its output as part of the scene. A `#` starts a comment.

| Surface | Fractions |
|---|---|
| `source` | 4: direction and width in degrees, for a light far away such as the sun |
| `sphere`, `bubble` | 4: centre, radius. A `bubble` faces inwards. |
| `polygon` | 3 for each point, counter-clockwise seen from the front. Holes are joined to the edge by seams. |
| `cone`, `cup` | 8: two centres, two radii. A `cup` faces inwards. |
| `cylinder`, `tube` | 7: two centres, one radius. A `tube` faces inwards. |
| `ring` | 8: centre, direction, inner and outer radius |
| `instance` | none: the texts name an octree file and a transformation |

| Material | Fractions |
|---|---|
| `light`, `illum` | 3: radiance in red, green, blue |
| `glow` | 4: the same, and the distance up to which it lights others |
| `spotlight` | 7: radiance, angle, direction |
| `mirror` | 3: reflection |
| `plastic`, `metal` | 5: colour, part reflected like a mirror, roughness |
| `trans` | 7: as before, then part let through and part let through straight |
| `dielectric` | 5: transmission, index of refraction, Hartmann constant |

There are more materials, and patterns, textures and mixtures, which can use formulas from other files.

## Open questions and notes

- Because of the `!` lines, opening a scene from someone else can run programs. A careful reader should not carry them out.
- We read the manual's part on surfaces and materials. The parts on patterns, textures and mixtures are not described here.
- The program's source code was not opened for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/Radiance_(software)>
- [Manual of Radiance 3.1, on Paul Bourke's site](https://paulbourke.net/dataformats/rad/rad31.html)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
