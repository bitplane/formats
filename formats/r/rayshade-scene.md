---
id: rayshade-scene
name: "Rayshade scene"
also_known_as: ["Rayshade input file"]
kinds: ["3D model or scene"]
extensions: ["ray"]
mime_types: []
platforms: ["Unix", "Amiga"]
developers: ["Craig Kolb"]
first_released: "<=1992"
date_basis: "sourced limit: the readme of an Amiga version of Rayshade 4.0 is dated 19 February 1992"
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

# Rayshade scene

Rayshade is a ray tracer by Craig Kolb. Its scene files are text. They describe the camera, lights, surfaces, shapes and textures, and can describe a short animation.

## How to recognise it

The file is plain text with keywords in small letters, such as `eyep`, `lookp`, `light`, `surface` and `sphere`. There is no signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Rayshade | the ray tracer itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Rayshade's input language, by Craig Kolb, edited by Paul Bourke](https://paulbourke.net/dataformats/rayshade)
- [RAYSHADE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FRAYSHADE%2FRAYSHADE.TXT): "Rayshade 4.0 Quick Reference", on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None on their own. By its readme, the package of [Rayshade 4.0 for the Amiga](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/RAYSHADE/RYSHD40N.LHA) has a folder with examples.

## Original software

- [Rayshade 4.0 for the Amiga](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/RAYSHADE/RYSHD40N.LHA), February 1992. The archive was not opened
- [RAYSHADE.ZIP](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/RAYSHADE/RAYSHADE.ZIP), in the same folder; its version is not known, and it was not opened

## Related formats

- [Rayshade image (pic)](../r/rayshade-image.md): a picture format of the same name

## Technical specification

Words are divided by any white space. Numbers can be replaced by a calculation in brackets, and `define name value` gives a value a name. The file goes through the C preprocessor first, so `#include`, `#define` and `/* … */` work.

**Picture and camera:**

| Keyword | Meaning | If missing |
|---|---|---|
| `screen` x y | size in pixels | 512 512 |
| `eyep` x y z | position of the eye | 0 −8 0 |
| `lookp` x y z | point looked at | 0 0 0 |
| `up` x y z | direction that is up | 0 0 1 |
| `fov` h v | field of view in degrees | 45 across |
| `aperture`, `focaldist`, `eyesep` | blur of depth, distance of focus, distance of two eyes | |
| `sample` n | n × n rays per pixel | |
| `maxdepth` n | how often a ray may be reflected | 15 |
| `background` r g b | colour behind the scene | |

With these values, x points right, z up and y away from the viewer.

**Lights:** `light`, a brightness or colour, then the kind.

| Kind | Values |
|---|---|
| `ambient` | none |
| `directional` | direction towards the light |
| `point` | position |
| `spot` | position, point aimed at, and settings of the cone |
| `extended` | radius and position |
| `area` | corner, a second corner with a number of samples, a third one with a number of samples |

**Shapes:** 

| Keyword | Values |
|---|---|
| `sphere` | radius, centre |
| `box` | two opposite corners |
| `cylinder` | radius, bottom, top |
| `cone` | radius and centre of the bottom, radius and centre of the top |
| `disc` | radius, centre, normal |
| `plane` | point, normal |
| `torus` | large radius, small radius, centre, axis |
| `triangle` | three points, each of which may have a normal |
| `poly` | three or more points, counter-clockwise seen from the front |
| `blob` | threshold, then strength, radius and centre of each part |
| `hf` | name of a file with heights |

Cylinders and cones are open at their ends.

**Groups.** `list … end` and `grid x y z … end` hold many shapes. `union`, `difference` and `intersect`, closed with `end`, combine two shapes. `name` gives a shape or group a name, and `object` puts it in the scene.

**Surfaces.** `surface` with a name takes `ambient`, `diffuse`, `specular` (colours), `specpow`, `reflect`, `transp`, `index`, `translucency` and others.

**Transformations** follow a shape: `translate`, `scale`, `rotate` with an axis and an angle in degrees, and `transform` with a 3 by 3 matrix in rows and a shift. Textures follow with the word `texture`, for example `checker`, `marble`, `wood` or `image`.

**Height files** hold a 32-bit integer n and then n × n 32-bit floats, with x running fastest, in the byte order of the machine. A value of −1000 or less leaves a hole.

## Open questions and notes

- Some examples in the document do not follow its text. One groups a shape with `define … defend`, another uses `speccoef` where the text has `specpow`.
- Rayshade's own source code was not opened for this page.

## Sources

- Date: [README.AMI](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/RAYSHADE/README.AMI)
- [Rayshade's input language, by Craig Kolb, edited by Paul Bourke](https://paulbourke.net/dataformats/rayshade)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
