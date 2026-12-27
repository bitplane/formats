---
id: bart-animated-file-format
name: "Animated File Format (BART AFF)"
also_known_as: ["AFF", "BART"]
kinds: ["3D model or scene"]
extensions: ["aff"]
mime_types: []
platforms: ["any"]
developers: ["Jonas Lext", "Ulf Assarsson", "Tomas Möller"]
first_released: "2000"
date_basis: "sourced: the draft is dated 15 May 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Animated File Format (BART AFF)

A text format for animated scenes, made at Chalmers University of Technology for BART, a benchmark for ray tracing of moving scenes. It is the [Neutral File Format (NFF)](../n/neutral-file-format.md) with commands for animation, textures and triangle meshes.

## How to recognise it

There is no mark. The file has the one-letter commands of the Neutral File Format, together with longer ones such as `tpa`, `xs`, `fm` or `am`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The parser of the BART authors, in C, in the [package with the scenes](https://www.cse.chalmers.se/~uffe/BART/BART_scenes_src.tar.gz) | reads the files; the package also has code for the animation |
| [BART-Animations](https://github.com/libingzeng/BART-Animations), 2018 | a later reader in C++ |

Neither of them was run for this page.

## Documentation

- [Lext, Assarsson and Möller: The Animated File Format, draft](http://www.cse.chalmers.se/~uffe/BART/aff.html)
- [BART: A Benchmark for Animated Ray Tracing](https://www.cse.chalmers.se/~uffe/BART/bart_tr_lores.pdf), technical report 00-14: the scenes and how to measure with them

## Samples

- [BART home page](https://www.cse.chalmers.se/~uffe/BART): three moving scenes, Kitchen, Robots and Museum, which the authors put into the public domain. They are in one [package with the source](https://www.cse.chalmers.se/~uffe/BART/BART_scenes_src.tar.gz) (24 MB, May 2000). Two corrected files, `animart7.aff.gz` and `animart8.aff.gz`, stand beside it

## Original software

There is no original program. The authors made the three scenes of the benchmark and gave a reader away; every tester was to use his own ray tracer.

## Related formats

- [Neutral File Format (NFF)](../n/neutral-file-format.md): the format that this one extends

## Technical specification

All commands of the Neutral File Format 3.9 stay valid. Comments start with `#` or `%`. The new commands are:

| Command | Meaning |
|---|---|
| `i` | read another file here |
| `d` | level of detail |
| `k` | a named set of key frames |
| `xs` | a fixed movement for everything between `{` and `}` |
| `x` | a movement by the key frames with this name, for everything between `{` and `}` |
| `a` | first time, last time, number of frames |
| `am` | ambient light |
| `la` | animated light |
| `fm` | material |
| `tt` | triangle with a texture |
| `tpa` | triangle whose corners and normals are given for several times |
| `m` | mesh |

**Movements.** `xs` gives a scale, an axis with an angle in degrees, and a shift. They work on the points in that order. Blocks can stand inside each other.

**Key frames.** `k` has a name and up to four lists: `transl`, `rot`, `scale` and `visibility`, each with its number of rows. A row has the time, the values and three numbers for tension, continuity and bias of the curve. A `rot` row has an axis and an angle in degrees. The first and last row only shape the curve and lie outside the motion, so four rows is the least. A set with the name `camera` moves the viewer.

**Material.** `fm` has ambient, diffuse and specular colour (three numbers each), then shininess, transmission and index of refraction.

**Animated triangles.** Between two times of `tpa` the corners move in a straight line.

**Mesh.** `m` is followed by lists with their counts: `vertices`, `normals`, `texturecoords` (with the name of a PPM picture) and `triangles`. A triangle gives the numbers of its corners, normals and texture positions, counted from 0.

The time between two frames is the last time minus the first, divided by the number of frames minus one. Axes are right-handed. Corners run counter-clockwise when seen from the front.

## Open questions and notes

The page calls itself a first draft; the mesh command came in on 26 June 2000.

## Sources

- [Lext, Assarsson and Möller: The Animated File Format, draft](http://www.cse.chalmers.se/~uffe/BART/aff.html)
- [BART home page](https://www.cse.chalmers.se/~uffe/BART)
