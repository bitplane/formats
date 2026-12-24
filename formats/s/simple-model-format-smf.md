---
id: simple-model-format-smf
name: "SMF (Simple Model Format of QSlim)"
also_known_as: ["Simple Model Format", "QSlim model"]
kinds: ["3D model or scene"]
extensions: ["smf"]
mime_types: []
platforms: []
developers: ["Michael Garland"]
first_released: "<=1999"
date_basis: "sourced limit: QSlim 2.0, which reads the format, is dated March 17, 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# SMF (Simple Model Format of QSlim)

A text format for polygon models by Michael Garland. It belongs to QSlim, his program that makes models simpler. It is modelled on Wavefront OBJ: a file with nothing but corners and faces is valid in both formats.

## How to recognise it

A text file of short lines that start with a small command, mostly `v` and `f`. There is no signature. Some files start with a comment such as `#SMF2.0`, and commands like `begin`, `bind`, `trans` or `set vertex_correction` don't exist in OBJ files.

## Versions and variants

Garland's document describes version 1.2. The simplest files, with only `v` and `f`, are the most common subset that other programs read.

## What opens it

| Program | What it does |
|---|---|
| QSlim | reads and writes; the author's own program |
| IVCON | reads and writes |
| FreeCAD | reads `v` lines and `f` lines with three corners, and ignores all others; also writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Michael Garland: [the format, version 1.2](https://github.com/alecjacobson/qslim/blob/7f0be4eaf49bda157b85730f469a10ef6dd2fbfd/mixkit/doc/SMF.txt)
- Michael Garland: [reader and writer in the MixKit library](https://github.com/alecjacobson/qslim/blob/7f0be4eaf49bda157b85730f469a10ef6dd2fbfd/mixkit/src/MxSMF.cxx) (free, open source)
- John Burkardt: [reader and writer in IVCON](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.cpp) (free, open source)
- FreeCAD: [mesh reader and writer](https://github.com/FreeCAD/FreeCAD/blob/6224d5dc5bbd522d8ba210bceec5cff20faf94d7/src/Mod/Mesh/App/Core/MeshIO.cpp) (free, open source)

## Samples

- [Burkardt's page on SMF](http://web.archive.org/web/2019id_/https://people.sc.fsu.edu/~jburkardt/data/smf/smf.html) (archive copy) lists small example files.

## Original software

- [QSlim](https://mgarland.org/software/qslim.html), the author's page

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): the model for this format

## Technical specification

Every line is empty, a comment that starts with `#`, or a command with its values.

| Command | Meaning |
|---|---|
| `v x y z` | a corner point. The points are numbered from 1. |
| `f a b c` | a triangle, corners counter-clockwise |
| `bind c vertex` | says to what the attribute lines belong. First word: `c` colour, `n` normal, `r` texture place. Second word: `vertex` or `face`. |
| `c r g b` | a colour, each part from 0 to 1 |
| `n a b c` | a normal |
| `r s t` | a place in the texture, from 0 to 1 |
| `tex name` | the texture picture |
| `begin`, `end` | start and end of a part with its own numbering and its own transformations |
| `trans dx dy dz` | move |
| `rot x 90` | turn round the axis `x`, `y` or `z`, in degrees |
| `scale sx sy sz` | scale |
| `t_trans`, `t_scale` | the same for places in the texture |
| `set vertex_correction n` | a number added to every point number in later faces |

A transformation is multiplied onto the right side of the current matrix. So the last one named acts on the points first.

Points of an outer part can't be used in an inner one.

**What Garland's reader adds.** A negative number in a face counts back from the last point. A face with four corners is cut into two triangles, along the diagonal that bends the surface less. More than four corners give a warning, and the face is left out.

## Open questions and notes

- Garland's text notes that normals aren't turned along with the points, and calls this a bug.
- The reader takes only one texture, only as a PPM picture, and turns it upside down.
- IVCON also skips lines that start with `$` and doesn't distinguish capital and small letters.

## Sources

- [QSlim 2.0](https://www.cs.cmu.edu/~garland/quadrics/qslim20.html), for the date
- [the format, version 1.2](https://github.com/alecjacobson/qslim/blob/7f0be4eaf49bda157b85730f469a10ef6dd2fbfd/mixkit/doc/SMF.txt)
- [reader and writer in the MixKit library](https://github.com/alecjacobson/qslim/blob/7f0be4eaf49bda157b85730f469a10ef6dd2fbfd/mixkit/src/MxSMF.cxx)
- [reader and writer in IVCON](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.cpp)
- [mesh reader and writer](https://github.com/FreeCAD/FreeCAD/blob/6224d5dc5bbd522d8ba210bceec5cff20faf94d7/src/Mod/Mesh/App/Core/MeshIO.cpp)
