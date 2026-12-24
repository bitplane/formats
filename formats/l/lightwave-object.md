---
id: lightwave-object
name: "LightWave object"
also_known_as: ["LWO", "LWOB", "LWLO", "LWO2"]
kinds: ["3D model or scene"]
extensions: ["lwo", "lw", "lwob"]
mime_types: []
platforms: ["Amiga", "Windows", "Mac OS X"]
developers: ["NewTek"]
first_released: "1990"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "LightWave Object"
  pronom: ["fmt/1205"]
  wikidata: []
  loc: []
  dexvert: ["lightWave"]
opened_by: "library"
status: researched
needs: []
---

# LightWave object

Three-dimensional models from LightWave 3D, NewTek's program for 3D pictures and animation, which began on the Amiga. An object has points, the surfaces between them, and the colours and textures of the surfaces.

## How to recognise it

An [IFF](../i/ilbm.md) file: `FORM` at the start, and the kind at offset 8.

## Versions and variants

| At offset 8 | Kind |
|---|---|
| `LWOB` | the first kind |
| `LWLO` | object with layers |
| `LWO2` | since LightWave 6.0 |

## What opens it

| Program | What it does |
|---|---|
| [assimp](https://github.com/assimp/assimp) (open source, C++) | reads `LWOB` and `LWO2` |
| Blender, with an add-on that dexvert includes | reads objects |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LWO2 description](https://documentation.help/LightWave/lwo2.html), from LightWave's own documentation, dated 9 November 2001
- [LWOB description](https://www.oocities.org/tokyo/9996/fmtlwob.html), dated 16 October 1996, and [an older one](http://www.martinreddy.net/gfx/3d/LWOB.txt) by Allen Hastings and Stuart Ferguson, 28 November 1994, with a worked example
- [LWLO description](http://www.martinreddy.net/gfx/3d/LWLO.txt), by Stuart Ferguson, 4 October 1995

## Samples

- [dexvert samples: lightWave](https://sembiance.com/fileFormatSamples/poly/lightWave/)

## Original software

None found yet.

## Related formats

- [LightWave scene](../l/lightwave-scene.md): puts objects, lights and cameras together

## Technical specification

Everything is in IFF blocks with a 4-letter name and a length; numbers have the high byte first. The main blocks of `LWO2` are:

| Block | Contents |
|---|---|
| `LAYR` | a layer |
| `PNTS` | points, three floating-point numbers each |
| `POLS` | faces, curves or patches, as lists of points |
| `VMAP` | values for points, such as texture positions |
| `TAGS`, `PTAG` | names, and which face has which name |
| `SURF` | a surface with its colours and textures |
| `CLIP` | a picture used as a texture; picture files are named, not stored |
| `ENVL` | a value that changes over time |
| `ICON` | a small picture of the object |

The main blocks of `LWOB` are fewer:

| Block | Contents |
|---|---|
| `PNTS` | points: x, y, z as 4-byte floats, usually in metres; y is up and z is forward |
| `SRFS` | names of the surfaces, each ending in a zero and padded to an even length |
| `POLS` | for each face: number of points, the points by number, and the surface, all in 2 bytes. Points count from 0, surfaces from 1. Points go clockwise as seen from outside. A negative surface means that smaller faces drawn on top follow: their count in 2 bytes, then the faces |
| `CRVS` | curves, stored in the same way with 2 bytes of flags at the end |
| `SURF` | one surface: its name, then smaller blocks whose lengths have only 2 bytes, such as `COLR` (red, green, blue, 0), `FLAG`, `DIFF`, `SPEC` and `TRAN` (256 is 100%) and `RIMG` (name of a picture that it reflects) |

`LWLO` is the same, but a `LAYR` block before each set of points and faces gives the number of the layer (1 to 10), whether it is in use, and its name.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/LightWave_3D> (the program came out in 1990)
- <https://fileformats.archiveteam.org/wiki/LightWave_Object>
- <https://documentation.help/LightWave/lwo2.html>
- <http://www.martinreddy.net/gfx/3d/LWOB.txt> and <http://www.martinreddy.net/gfx/3d/LWLO.txt>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `LightWave 3D Object`, `(LWOB)`, `(LWO2)`
