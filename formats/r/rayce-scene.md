---
id: rayce-scene
name: "Rayce scene (R)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["r"]
mime_types: []
platforms: ["DOS", "Linux", "Unix"]
developers: ["Han-Wen Nienhuys"]
first_released: "<=1994"
date_basis: "sourced limit: [Ray Tracing News](https://github.com/erich666/RayTracingNews/blob/4098669809ad88cc09edd087ae8b6cedb5a6ceca/text/RTNv7n3.txt), July 1994, about version 2.8"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Rayce scene (R)

Scenes for Rayce, a free ray tracer that Han-Wen Nienhuys wrote to learn how ray tracing works. They are text in a language like that of POV-Ray.

## How to recognise it

Text without a known mark. The maker names `papercl.r` and `luchter.r` as scenes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Rayce (GPL) | the program itself; its companion Rayfmt indents the text of scenes |
| [3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) (closed) | lists it |

## Documentation

- [Ray Tracing News 7, number 3](https://github.com/erich666/RayTracingNews/blob/4098669809ad88cc09edd087ae8b6cedb5a6ceca/text/RTNv7n3.txt): what version 2.8 can do and what its packages hold
- [Ray Tracing News 7, number 1](https://github.com/erich666/RayTracingNews/blob/4098669809ad88cc09edd087ae8b6cedb5a6ceca/text/RTNv7n1.txt): the first word of the program

## Samples

More than 20 scenes come with Rayce 2.7 on the CD [Stars of Shareware: Raytrace & Morphing](https://archive.org/details/sos-raytrace), in `PROGRAMM/RAYTRACE/RAYCE27`:

- [`BALLS.R`](https://archive.org/download/sos-raytrace/SOS-RAYTRACE.ISO/PROGRAMM/RAYTRACE/RAYCE27/BALLS.R) (1,233 bytes)
- [`PAPERCL.R`](https://archive.org/download/sos-raytrace/SOS-RAYTRACE.ISO/PROGRAMM/RAYTRACE/RAYCE27/PAPERCL.R) (2,465 bytes)
- [`LAMP.R`](https://archive.org/download/sos-raytrace/SOS-RAYTRACE.ISO/PROGRAMM/RAYTRACE/RAYCE27/LAMP.R) (1,860 bytes)

## Original software

- [Stars of Shareware: Raytrace & Morphing](https://archive.org/details/sos-raytrace) (CD, December 1994): Rayce 2.7 for DOS of February 1994, unpacked in `PROGRAMM/RAYTRACE/RAYCE27`, and its source code in `PROGRAMM/SOURCE/RAYCE27S`

## Related formats

- [POV-Ray scene](../p/pov-ray-scene.md): the language it is modelled on

## Technical specification

The language has sphere, quadric, plane, box, torus, algebraic surface, superquadric, polygon, triangle and disc, and also light sources. Objects can be put together, drawn out along a line, and cut with one another. Version 2.8 had no cones, height fields, Bézier patches or blobs.

## Open questions and notes

- Version 2.8 came as `rayce28s.zip` (source code), `rayce28d.zip` (manual and scenes), `rayce28x.zip` (DOS) and `rayce28l.zip` (Linux). These names help in a search on old discs.

## Sources

- [Ray Tracing News 7, number 3](https://github.com/erich666/RayTracingNews/blob/4098669809ad88cc09edd087ae8b6cedb5a6ceca/text/RTNv7n3.txt)
- [Ray Tracing News 7, number 1](https://github.com/erich666/RayTracingNews/blob/4098669809ad88cc09edd087ae8b6cedb5a6ceca/text/RTNv7n1.txt)
- [Stars of Shareware: Raytrace & Morphing](https://archive.org/details/sos-raytrace): list of files
