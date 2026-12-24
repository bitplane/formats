---
id: polyray-scene
name: "Polyray scene"
also_known_as: ["Polyray input file"]
kinds: ["3D model or scene"]
extensions: ["pi"]
mime_types: []
platforms: ["DOS"]
developers: ["Alexander R. Enzmann"]
first_released: "1994"
date_basis: "sourced limit: the manual for version 1.7 has copyright years 1991 to 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software"]
---

# Polyray scene

Polyray is a ray tracer by Alexander R. Enzmann. Its scene files are text and close to a programming language: they have variables, functions, conditions and animation.

## How to recognise it

There is no mark. Typical words are `viewpoint {`, `object {`, `define` and `start_frame`. Vectors have angle brackets and commas: `<0, 5, -5>`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Polyray | the program itself |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Polyray manual, version 1.7, on Paul Bourke's site](https://paulbourke.net/dataformats/polyray/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Tachyon scene](../t/tachyon-scene.md), [YASRT scene](../y/yasrt-scene.md), [RayLab scene and texture](../r/raylab-scene.md): scene files of other ray tracers

## Technical specification

Names are case-sensitive. Comments are `/* … */`, or `//` up to the end of the line. Vectors are written `<x, y, z>`, lists `[a, b, c]`, counted from 0. `define name …` stores a value, an object or a texture.

**View.** All lines are optional and can be in any order. The most important ones:

| Word | Meaning | If missing |
|---|---|---|
| `from` | position of the eye | <0, 0, -1> |
| `at` | point in the middle of the image | <0, 0, 0> |
| `up` | direction that is up | <0, 1, 0> |
| `angle` | field of view in degrees, from top to bottom | 45 |
| `resolution` | columns, rows | 256, 256 |
| `aspect` | width divided by height | 1.0 |
| `hither`, `yon` | nearest and farthest distance | 0.001, 100000 |

Axes are left-handed. A negative `aspect` makes them right-handed, and this turns the direction of rotations round too.

**Objects.** `object { shape, texture, changes }`. The changes `translate`, `rotate` and `scale` work in the order in which they are written. Rotation is in degrees, about x first, then y, then z.

| Shape | Values |
|---|---|
| `polygon` | number of corners, then the corners |
| `patch` | three times a corner and its normal, each with an optional `UV u, v` |
| `bezier` | two numbers no longer used, the number of steps in both directions, 16 control points |
| `blob` | a surface around several points |
| height fields | from a formula, or from a Targa, GIF or JPEG file |

Objects can be joined, cut and subtracted. In the manual's examples `+` joins them.

**Light.** `light colour, position`, or only `light position` for white. `spot_light` has a target and an angle too.

**Animation.** `start_frame`, `end_frame` and `total_frames` set the number of images, and the variable `frame` can be used in any formula.

## Open questions and notes

- The manual names a program TTFX.EXE that turns the letters of a TrueType font into shapes for Polyray.
- The table shows part of the shapes only. The manual has the full list.

## Sources

- [Polyray manual, version 1.7, on Paul Bourke's site](https://paulbourke.net/dataformats/polyray/)
