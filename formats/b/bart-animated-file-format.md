---
id: bart-animated-file-format
name: "Animated File Format (BART AFF)"
also_known_as: ["AFF", "BART"]
kinds: ["3D model or scene"]
extensions: ["aff"]
mime_types: []
platforms: []
developers: ["Jonas Lext", "Ulf Assarsson", "Tomas Möller"]
first_released: "=2000"
date_basis: "sourced: the draft is dated 15 May 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software", "platforms"]
---

# Animated File Format (BART AFF)

A text format for animated scenes, made at Chalmers University of Technology for BART, a benchmark for ray tracing of moving scenes. It is the [Neutral File Format (NFF)](../n/neutral-file-format.md) with commands for animation, textures and triangle meshes.

## How to recognise it

There is no mark. The file has the one-letter commands of the Neutral File Format, together with longer ones such as `tpa`, `xs`, `fm` or `am`.

## Versions and variants

None recorded.

## What opens it

No other program that opens these files was found.

## Documentation

- [Lext, Assarsson and Möller: The Animated File Format, draft](http://www.cse.chalmers.se/~uffe/BART/aff.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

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
