---
id: prt-ray-tracer-scene
name: "PRT scene (Parallel Ray Trace)"
also_known_as: ["PRT Input File Format", "Parallel Ray Trace"]
kinds: ["3D model or scene"]
extensions: ["dat"]
mime_types: []
platforms: ["Unix"]
developers: ["Kory Hamzeh"]
first_released: "1990"
date_basis: "sourced limit: the year of the copyright in the document"
registry_ids:
  just_solve: "PRT scene description"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# PRT scene (Parallel Ray Trace)

PRT is a ray tracer by Kory Hamzeh that spreads its work over several computers in a network. Its scene file is a small text format based on Eric Haines' Neutral File Format (NFF).

## How to recognise it

The file is plain text. It must begin with the words `from`, `at`, `up`, `angle` and `resolution`, one per line.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| prt | the ray tracer itself, listed by the Just Solve wiki with its source code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PRT input file format, on Paul Bourke's site](https://paulbourke.net/dataformats/prt/)
- [Encyclopedia of Graphics File Formats: PRT](https://www.fileformat.info/format/prt/egff.htm)
- [Just Solve the File Format Problem: PRT scene description](http://fileformats.archiveteam.org/wiki/PRT_scene_description)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Each line is a word with its values.

| Word | Values |
|---|---|
| `from` | position of the eye |
| `at` | point in the centre of the picture |
| `up` | direction that is up |
| `angle` | angle of view in degrees |
| `resolution` | width and height in pixels |
| `light` | position. All lights must come before the first shape. |
| `background` | red, green, blue, and the letter `y` |
| `surface` | 19 numbers, see below. It holds for all shapes that follow. |
| `cone` | base, its radius, top, its radius. Also used for cylinders. |
| `sphere` | centre, radius |
| `hsphere` | centre, radius, thickness: a hollow sphere |
| `polygon` | number of points; then the points on lines of their own |
| `ring` | centre, two points on the ring, outer radius, inner radius |
| `quadric` | centre, smallest x y z, largest x y z, ten coefficients |
| `instance` name … `end_instance` | a group of shapes and surfaces. Groups cannot be nested. |
| `instance_of` | name of a group and the place to put it |

**Surface:**

| Numbers | Meaning |
|---|---|
| 1–3 | colour of reflected light, usually 1 1 1 |
| 4 | part of the light that is reflected |
| 5–7 | colour of light that passes, usually 1 1 1 |
| 8 | transparency, 0 to 1 |
| 9–11 | ambient colour |
| 12–14 | diffuse colour |
| 15–17 | colour of highlights |
| 18 | Phong power: larger numbers give smaller highlights |
| 19 | index of refraction |

The points of a polygon run counter-clockwise when seen from the front, in a right-handed system. They lie in one plane, and the first two edges form a convex corner.

## Open questions and notes

- The lists of words have `hsphere`, but the line that explains the hollow sphere writes `sphere`. We could not check which the program expects.
- The two descriptions both go back to the author's own text, so they are not independent.
- The `y` after the background colour stands for a feature that was not finished.

## Sources

- [PRT input file format, on Paul Bourke's site](https://paulbourke.net/dataformats/prt/)
- [Encyclopedia of Graphics File Formats: PRT](https://www.fileformat.info/format/prt/egff.htm)
- [Just Solve the File Format Problem: PRT scene description](http://fileformats.archiveteam.org/wiki/PRT_scene_description)
