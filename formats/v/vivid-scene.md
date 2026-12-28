---
id: vivid-scene
name: "Vivid scene"
also_known_as: ["Vivid input format", "Vivid script"]
kinds: ["3D model or scene"]
extensions: ["v", "vc", "vo", "vs"]
mime_types: []
platforms: ["DOS"]
developers: ["Stephen B. Coy"]
first_released: "1989"
date_basis: "sourced limit: the first year in the copyright line of version 2.0"
registry_ids:
  just_solve: "Vivid scene description"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Vivid scene

Vivid is a ray tracer for DOS by Stephen B. Coy. Its scenes are text files that look a little like C. A main file usually takes in others with colours, objects and surfaces.

## How to recognise it

The file is plain text without a signature. It has a block `studio { … }` and blocks such as `light {`, `surface {` and `sphere {`. The main file ends in `.v`. The manual suggests `.vc`, `.vo` and `.vs` for the files it includes.

## Versions and variants

Version 2.0 is described here. The author told the writers of the Encyclopedia of Graphics File Formats that the format changed all the time, with 18 test versions in the year after 2.0.

**Bob** is a second ray tracer by the same author, with a scene format of its own that looks alike. It is described in the book "Photorealism and Ray Tracing in C" by Watkins, Coy and Finlay, which came with the program on disk. The book is sold and was not opened for this page, and no free description was found. So it isn't known here in which points Bob differs.

## What opens it

| Program | What it does |
|---|---|
| Vivid | the ray tracer itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of Vivid 2.0, March 1992, on Paul Bourke's site](https://paulbourke.net/dataformats/vivid/)
- [Encyclopedia of Graphics File Formats: Vivid and Bob](https://www.fileformat.info/format/vividbob/egff.htm): a short description, with letters from the author
- [Just Solve the File Format Problem: Vivid scene description](http://fileformats.archiveteam.org/wiki/Vivid_scene_description), and [Bob ray tracer scene description](http://fileformats.archiveteam.org/wiki/Bob_ray_tracer_scene_description)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Vivid and for discs with ray tracing programs. A web search found only descriptions of the program.

## Related formats

- [Bob ray tracer bitmap](../b/bob-ray-tracer-bitmap.md): the pictures of the sister program Bob
- [Alias PIX](../a/alias-pix.md): Vivid writes its pictures (`.img`) in a form the manual calls compatible with Alias

## Technical specification

Upper and lower case matter. Coordinates are right-handed: x to the right, y into the picture, z up. Colours are red, green, blue from 0 to 1. A value can be a calculation, also with vectors. `#define`, `#undef` and `#include` work as in C, and `//` starts a comment.

**`studio`** holds the settings of the picture:

| Word | Meaning |
|---|---|
| `from`, `at`, `up` | position of the eye, point looked at, direction that is up |
| `angle` | angle of view |
| `resolution` | width and height |
| `start`, `stop` | first and last line to compute |
| `aspect` | proportion of width to height |
| `projection` | `flat`, `spherical`, `orthographic` or `parallax` |
| `ambient`, `background`, `haze` | light everywhere, colour behind the scene, fog |
| `antialias`, `threshold`, `samples`, `jitter` | smoothing |
| `aperture`, `focal_length` | blur of depth |
| `no_shadows`, `no_exp_trans`, `caustics`, `depth`, `bunching` | how rays are traced |

**`light`** has a `type` (`point`, `directional`, `spherical` or `spot`) and its settings.

**`surface`** holds `diffuse`, `ambient`, `specular`, `shine`, `transparent`, `ior`, `fuzz` and `no_antialias`. It may contain a `texture` (`checker`, `spherical`, `noise` or `mandelbrot`, which mixes two surfaces) or a `bump` with waves or turbulence. A surface holds for all shapes after it.

**Shapes:**

| Word | Contents |
|---|---|
| `sphere` | `center`, `radius`, perhaps `fuzz` |
| `ring` | `center`, `normal`, `min_radius` and `max_radius`, or one `radius` |
| `polygon` | `points` with their number, then a `vertex` for each. They may run in either direction. |
| `patch` | a triangle: three times `vertex` and `normal` |
| `cone` | `base`, `base_radius`, `apex`, `apex_radius`. It is open at both ends. |

**`transform { scale … rotate … translate … }`** moves the shapes that follow. The steps are carried out in the order they are written, and angles are in degrees. The blocks form a stack, and `transform_pop` takes the last one off. Only polygons and patches can be scaled by different amounts along the axes.

**`clip`** inside a shape cuts a part away, along a plane (`center`, `normal`: the side the normal points to stays), a sphere or a cone (`inside` or `outside` stays). `global_clip` does the same for the shapes that follow, until `clip_pop`.

## Open questions and notes

- The manual warns that patterns on a surface do not move with a transformed object.
- Other versions of Vivid may differ. This page follows version 2.0.
- The program's own reader was not opened, and we have no second description. The chapter in the Encyclopedia of Graphics File Formats agrees on the coordinates, colours and calculations, but doesn't describe the shapes.

## Sources

- [Manual of Vivid 2.0, March 1992, on Paul Bourke's site](https://paulbourke.net/dataformats/vivid/)
- [Just Solve the File Format Problem: Vivid scene description](http://fileformats.archiveteam.org/wiki/Vivid_scene_description)
- [Encyclopedia of Graphics File Formats: Vivid and Bob](https://www.fileformat.info/format/vividbob/egff.htm)
- [Just Solve the File Format Problem: Bob ray tracer scene description](http://fileformats.archiveteam.org/wiki/Bob_ray_tracer_scene_description)
