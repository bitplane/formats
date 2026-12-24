---
id: vort-art-scene
name: "VORT art scene"
also_known_as: ["Art ray tracer scene", "Very Ordinary Rendering Toolkit scene"]
kinds: ["3D model or scene"]
extensions: ["scn"]
mime_types: []
platforms: ["Unix", "DOS", "VMS"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: the manual in VORT 2.3.3 is dated 22 July 1993; some files in the archive are from 1990"
registry_ids:
  just_solve: "VORT art scene"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples"]
---

# VORT art scene

Scenes for `art`, the ray tracer in the Very Ordinary Rendering Toolkit. They are text files with commands and braces, and they can calculate.

## How to recognise it

A text file without a signature. The program wants the ending `.scn`. Typical are words such as `lookat(…)`, `fieldofview 45`, and blocks like `sphere {` with `center (…)`, `radius` and `material 0.0, 0.75, 0.25, 20.0`.

Scenes of other programs also end in `.scn`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| art | reads; the original program, source code public |

A search on GitHub found no other reader.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VORT 2.3.3 (compressed tar file)](https://ftp.gwdg.de/pub/misc/grafik/vogl/vort.tar.gz): the manual is `art/docs/art.doc`, the grammar `art/src/gram.y`, and the heights are read in `art/src/hfield.c`
- [Just Solve the File Format Problem: VORT art scene](http://fileformats.archiveteam.org/wiki/VORT_art_scene)

## Samples

- [VORT 2.3.3 (compressed tar file)](https://ftp.gwdg.de/pub/misc/grafik/vogl/vort.tar.gz): the folder `art/scenes`. The scenes were not opened for this page.

## Original software

- [VORT 2.3.3 (compressed tar file)](https://ftp.gwdg.de/pub/misc/grafik/vogl/vort.tar.gz)

## Related formats

- [VORT file](../v/vort-file.md): the pictures `art` writes and uses as patterns
- [Object File Format (Geomview OFF)](../o/object-file-format-off.md): meshes that a scene can load

## Technical specification

Comments are written as in C, or run from `#` to the end of the line. `name=calculation` sets a variable, `include file` takes in another file. For animations, `frameno` holds the number of the picture, and in the name of an included file the ending `.frameid` is replaced by that number.

**Settings for the whole scene.**

| Word | Meaning |
|---|---|
| `lookat(eye, point, twist)` | seven numbers: position of the eye, point looked at, turn in degrees round the line of sight |
| `up(x, y, z)` | which way is up; the default is y. It must stand before `lookat`. |
| `fieldofview` | angle in degrees, 90 if missing |
| `projection`, `screensize` | with perspective or without; size of the window looked through |
| `raysperpixel`, `antialiasing`, `pixelgrid` | smoothing of edges |
| `background`, `ambient` | colours, three numbers from 0 to 1 with commas |
| `fogfactor`, `rfactor`, `hazecolour`, `falloff` | fog and loss of light |
| `maxhitlevel` | how often a ray is mirrored, 6 if missing |
| `subdivision`, `maxtreedepth` | how space is divided to save time |
| `output`, `title` | kind of picture file and its title |

**Shapes.** Each is a word and a block in braces.

| Word | Contents |
|---|---|
| `sphere`, `ellipsoid` | `center` and `radius`, or `radii` with three numbers |
| `box`, `superquadric` | two `vertex` for opposite corners; the second also has an `order` |
| `cylinder` | two `center`, `radius` (or `radii` for an oval) |
| `cone` | `vertex` for the tip, `center`, `radius`. With a second `center` and `radius` in place of the tip it is cut off. |
| `torus` | `center`, `radius` of the ring, `radius` of the tube; it lies in the x-y plane |
| `disk`, `ring` | `center` and one or two `radius`, in the x-y plane |
| `polygon` | three or more `vertex`, each perhaps with a normal in brackets and a colour |
| `patch` | `basis` (`bezier`, `bspline` or `cardinal`), then 16 numbers each in `geomx`, `geomy`, `geomz` |
| `blobby` | `threshold`, and `metaball (centre), radius, strength` |
| `geometry` | a mesh in an OFF file (`offfile`), a `strip` of triangles or a `heightfield` |
| `algebraic` | an `equation` written as in TeX between `$$` signs, up to order 12 |
| `composite` | several shapes that move together |
| `csg` | named shapes and a formula with `+` (join), `-` (cut away) and `*` (keep what is common) |
| `light` | `colour`, `location`, perhaps `direction`, `angle`, `insideangle`, `radius` |

A shape that has a name isn't drawn itself, but can be used under that name as often as wanted. `repeat 4 { … }` places several copies, each moved further than the last.

**Surface.** `colour` (or `color`), `material` with four numbers (refraction, diffuse part, shiny part, sharpness of the highlight), `reflectance`, `transparency`, `absorption`, `ambient`, and `texture` with a pattern such as `marble`, `wood`, `granite`, `waves` or `tile` (a VORT picture). These values, like the movements, are kept on a stack: what stands outside a block holds for the shapes after it.

**Moving.** `translate(x, y, z)`, `rotate(degrees, axis)`, `scale(x, y, z)`, or `transform { … }` with 12 numbers. Those are three rows for turning and size, then a fourth row with the shift, so a point is multiplied from the left.

**Heights.** A `heightfield` file starts with a line `HEIGHTFIELD width depth`, followed by 32-bit floats. An older kind starts with a 32-bit whole number for the side of a square. Colours for it stand in a file with `COLORFIELD width depth` and three floats per point. The program reads these numbers in the byte order of the computer it runs on.

## Open questions and notes

- The manual names no authors, and the maker is therefore left open here.
- The order of the bytes in height files isn't marked in the file.

## Sources

- [VORT 2.3.3 (compressed tar file)](https://ftp.gwdg.de/pub/misc/grafik/vogl/vort.tar.gz)
- [Just Solve the File Format Problem: VORT art scene](http://fileformats.archiveteam.org/wiki/VORT_art_scene)
