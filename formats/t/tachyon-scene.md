---
id: tachyon-scene
name: "Tachyon scene"
also_known_as: ["Tachyon ray tracer scene", "Parallel/Multiprocessor Ray Tracing scene"]
kinds: ["3D model or scene"]
extensions: ["dat"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["John E. Stone"]
first_released: "1995"
date_basis: "sourced limit: Wikipedia says the program was moved to MPI in 1995, so it existed by then"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Tachyon scene

Tachyon is a ray tracer for parallel computers by John E. Stone. Its scene files are text with a camera, lights, simple shapes and textures.

## How to recognise it

The file starts with the word `BEGIN_SCENE` and ends with `END_SCENE`. Comments can stand before it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Tachyon | the program itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tachyon scene description, from the manual by John E. Stone](https://paulbourke.net/dataformats/tachyon/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Polyray scene](../p/polyray-scene.md), [YASRT scene](../y/yasrt-scene.md), [RayLab scene and texture](../r/raylab-scene.md): scene files of other ray tracers

## Technical specification

Words are separated by white space, and case doesn't matter for keywords. Names of textures are case-sensitive. A `#` with white space around it starts a comment. `INCLUDE` reads another file at that point. After `BEGIN_SCENE` comes `RESOLUTION` with width and height.

**Camera.** All values are needed, in this order:

```
CAMERA
  ZOOM 1.0
  ASPECTRATIO 1.0
  ANTIALIASING 0
  RAYDEPTH 5
  CENTER 0.0 0.0 -5.0
  VIEWDIR 0.0 0.0 1.0
  UPDIR 0.0 1.0 0.0
END_CAMERA
```

A zoom of 1 gives a view of 90 degrees.

**Objects.** Each one ends with a texture:

| Word | Values |
|---|---|
| `LIGHT` | `CENTER`, `RAD`, optional `ATTENUATION CONSTANT … LINEAR … QUADRATIC …`, `COLOR` |
| `SPHERE` | `CENTER`, `RAD` |
| `TRI` | `V0`, `V1`, `V2` |
| `STRI` | the same, then normals `N0`, `N1`, `N2` |
| `PLANE` | `CENTER`, `NORMAL` |
| `RING` | `CENTER`, `NORMAL`, `INNER`, `OUTER` |
| `CYLINDER` | `CENTER`, `AXIS`, `RAD`; endless in both directions |
| `FCYLINDER` | the same, but it begins at `CENTER` and is as long as `AXIS`; open at both ends |
| `BOX` | `MIN`, `MAX` |
| `SCAPE` | `RES`, `SCALE`, `CENTER`: a random landscape |
| `SCALARVOL` | `MIN`, `MAX`, `DIM`, `FILE`: a block of measured values from another file |

**Textures.** Either a name, or `TEXTURE AMBIENT … DIFFUSE … SPECULAR … OPACITY … COLOR r g b TEXFUNC n`. Colours go from 0 to 1. `TEXDEF name` stores a texture under a name, `TEXALIAS new old` gives it a second one. `TEXFUNC` chooses a pattern:

| Value | Pattern |
|---|---|
| 0 | none |
| 1 | checkerboard |
| 2 | grit |
| 3 | marble |
| 4 | wood |
| 5 | gradient noise |
| 6 | not described |
| 7, 8, 9 | image around a cylinder, around a sphere, on a plane; a PPM file name follows |

Patterns other than 0 are followed by `CENTER`, `ROTATE` and `SCALE`.

## Open questions and notes

- The text describes version 0.93.1 and is partly a copy of the one for 0.92. Later versions have more, and we didn't read their manuals.
- The example for an image on a sphere uses `TEXFUNC 7`, which the table lists as the cylinder.

## Sources

- [Wikipedia: Tachyon](https://en.wikipedia.org/wiki/Tachyon_(software))
- [Tachyon scene description, from the manual by John E. Stone](https://paulbourke.net/dataformats/tachyon/)
