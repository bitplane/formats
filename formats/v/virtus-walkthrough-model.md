---
id: virtus-walkthrough-model
name: "Virtus WalkThrough model"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["wlk", "wlb"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Virtus Corporation"]
first_released: "<=1991"
date_basis: "sourced limit: a review in February 1991 calls the program brand new"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# Virtus WalkThrough model

Buildings and other solid models from Virtus WalkThrough, a Macintosh program for drawing rooms from above and from the side and then walking through them.

## How to recognise it

Begins with `FORM`, a u32 length and `VMDL`. The next chunk is `VERS`.

## Versions and variants

All samples have 1.0 (`0100 0000`) in `VERS`. Files of the later WalkThrough Pro weren't looked at. Pro 1.0 brought pictures on surfaces, and Pro 2.0 (1994) also takes QuickTime films for them. The Windows version keeps models as `.wlk` and libraries of things as `.wlb`. Its files were not compared with those of the Macintosh.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Virtus WalkThrough for the Macintosh (closed) | the original program |
| [Virtus WalkThrough Pro 2.0](https://www.macintoshrepository.org/295-virtus-walkthrough-pro-2-0) (Macintosh, closed) | the later program. It saves a view as PICT, TIFF or EPS |

## Documentation

None found.
- The manual of the Windows version, as `.WRI` texts in `VIRTUS/MANUAL` on disc 1 of [Virtual Reality Madness and More](https://archive.org/details/Virtual.Reality.Madness.And.More.Discs). It was not opened for this page

## Samples

- Eight models in the folder `Misc/Virtual Reality/Virtus VR ⁄ WalkThrough  Files` of Ultra Mac Games 1, on [DiscMaster](https://discmaster.textfiles.com/browse/22152)
- 21 `.WLK` models in `VIRTUS/MODELS` and 4 `.WLB` libraries in `VIRTUS/LIBRARY` on disc 1 of [Virtual Reality Madness and More](https://archive.org/details/Virtual.Reality.Madness.And.More.Discs) (1994), for Windows

## Original software

- A demo from 1991 on the Apple Color Graphics Sampler, on [DiscMaster](https://discmaster.textfiles.com/browse/27242)
- [Virtus WalkThrough Pro 2.0](https://www.macintoshrepository.org/295-virtus-walkthrough-pro-2-0) (1994) at Macintosh Repository. It was not opened for this page
- The Windows version is in the folder `VIRTUS` on disc 1 of [Virtual Reality Madness and More](https://archive.org/details/Virtual.Reality.Madness.And.More.Discs) (1994). It was not opened for this page

## Related formats

- IFF, the way the file is divided into chunks. Here the contents of `ROOT` are chunks too, but `ROOT` isn't marked as a group

## Technical specification

No description was found. This was worked out from the eight samples, with 2,134 solids in them. The chunks fill all eight files, and pictures of seven look right: among them a church, a castle and a tank. The program was not run or taken apart.

Numbers have the high byte first. Nearly all lengths and angles are fixed-point numbers of 32 bits, in 1/65,536. Lengths are in inches in all samples. Angles are in radians.

A chunk is four letters, a u32 length and the contents.

| Chunk in `VMDL` | Content |
|---|---|
| `VERS` | version |
| `PREF`, `CPRF`, `VPRF` | settings and views, not worked out |
| `LAYR` | layers |
| `ROOT` | the model |
| `TXTB` | pictures for surfaces, empty in all but one sample. Not worked out |

**Layers:** u16 number of layers. Each is a name with its length in front, filled up to an even size, and 6 bytes that weren't worked out.

### Objects

`ROOT` holds the unit as f64 metres (0.0254), the lights, the background colour and then the objects. A solid is a `PRSM` and a group is a `PGRP`. Both can hold further solids and groups, such as the furniture of a room. All places are counted from the origin of the model, not from the object around them.

| Chunk | Content |
|---|---|
| `LOCK` | u16, 0 in all samples |
| `LNUM` | u16 number of the layer, counted from 0 |
| `COLR` | two colours of 4 bytes: how opaque (0, 80 or FF), red, green, blue. The solid is drawn with the second one |
| `POLY` or `MESH` | the shape |
| `POSN` | 12 numbers: place x, y, z; turn about x, y, z; three that are mostly 0; scale x, y, z |
| `SLIC` | planes that cut the solid |
| `ESLC` | 40 bytes for each plane, probably for editing |
| `SURF` | a face that differs from the rest |
| `CONN` | faces that touch |
| `LGHT`, `ELGT` | lights inside this solid |

**`POLY`**, an outline pushed along an axis:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | 1 to 3, how it was drawn. 2 always has four points |
| 2 | u8 | axis: 1 x, 2 y, 3 z |
| 3 | u8 | 1 straight, 2 pointed. 4 is probably rounded |
| 4 | u16 | not known |
| 6 | 2 × fixed | the two ends on the axis. A pointed solid has its point at the first |
| 14 | 16 bytes | mostly 0 |
| 30 | u16 | number of points |
| 32 | | the points |

The two numbers of a point are x, y for axis z; y, z for axis x; and z, x for axis y. A pointed solid has its point over 0, 0.

**`MESH`:** u16 number of points, the points with x, y, z, u16 number of faces, then for each face a u16 count and the u16 numbers of its points. In the samples it is always one outline of 10 or 16 points, once from each side.

**`SLIC`:** u16 number of planes, then a, b, c, d for each. The part with ax + by + cz + d above 0 stays. The solid itself is stored whole. All 200 planes go through their solid.

### Faces

Faces have numbers from 0:

- Straight: 0 is the end with the higher number on the axis. 1 is the side from the last point to the first, 2 the side from the first point to the second, and so on. The other end is last
- Pointed: the sides in the same order from 0, then the base
- The faces made by cuts come after these

**`SURF`** has the u16 number of the face, then a `COLR` with a colour for the face, any number of `FEAT`, or both.

**`FEAT`** is a flat shape on the face, such as a window or a door:

| Part | Content |
|---|---|
| first u16 | 1 or 2, not known |
| `COLR` | how opaque, red, green, blue. With 0 it is an opening |
| `POLY` | u16 how it was drawn, u16 number of points, the points |
| `POSN` | 6 numbers: place x, y; turn; one that is always 0; scale x, y |

The place counts from a corner of the face. On the sides of a solid with axis z, x runs along the wall and y upwards. On the sides of the other solids x runs along the axis. 649 of 651 shapes lie within their face.

**`CONN`** has a u16 number of entries, and each has four i16: an object, its face, another object, its face. Objects are counted from 0 in the solid or group that holds the `CONN`, and -1 is that solid itself. In 132 of 144 entries the two faces are in the same plane. The program probably uses this to let an opening go through both.

## Open questions and notes

- Settings and views
- Pictures on surfaces: `TXTB`, `PLTX`, `SUTX` and `SFTX`, seen in one sample
- The shape of kind 4, of which there are ten
- The light chunks. They hold a colour and a direction for each light

## Sources

- <https://discmaster.textfiles.com/browse/22152>
- [Virtus WalkThrough Pro 2.0 at Macintosh Repository](https://www.macintoshrepository.org/295-virtus-walkthrough-pro-2-0)
- [Computer Graphics World, February 1991: review](https://archive.org/details/computer-graphics-world-february-1991)
- [Virtual Reality Madness and More: list of files](https://archive.org/details/Virtual.Reality.Madness.And.More.Discs)
