---
id: raylab-scene
name: "RayLab scene and texture"
also_known_as: ["RLT", "RL"]
kinds: ["3D model or scene", "texture"]
extensions: [".rl", ".rlt"]
mime_types: []
platforms: ["Amiga"]
developers: ["Marcus Geelnard"]
first_released: "<=1996"
date_basis: "sourced limit: the date of version 1.0 on Aminet"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# RayLab scene and texture

Texts that describe scenes for RayLab, a free program for ray tracing written for the Amiga. A scene has bodies, lamps, a camera and textures. A texture is a pattern worked out by the program, or a picture on the surface.

## How to recognise it

A text without a signature. TrID gives `DefTexture:` and a line end as the start of `.rlt` files. The scenes that come with the program end in `.rl`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [RayLab](https://aminet.net/gfx/3d/RayLab.readme) | makes pictures from the scenes; with source code in C |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- RayLab's manual, in the packages [RayLab 1.0](https://aminet.net/gfx/3d/RayLab.readme) and [RayLab for WarpOS](https://aminet.net/gfx/3d/raylabwos.readme) on Aminet
- [TrID's list](https://mark0.net/soft-trid-deflist-r.html)

## Samples

The packages on Aminet have scenes with them.

## Original software

[RayLab](https://sourceforge.net/projects/raylab/), on SourceForge.

## Related formats

None known.

## Technical specification

From the manual of version 1.1. Each part begins with its name and a colon and ends with `:end`. Words and numbers in it are divided by spaces or line ends. `#` begins a comment.

A part `texture:` in a body sets its surface. A part `Deftexture:` sets it for all bodies that follow.

| Word | Meaning | Without it |
|---|---|---|
| `color` | red, green, blue from 0.0 to 1.0 | 1.0 0.3 0.0 |
| `colormap` | number of entries, at most 10, then for each a place from 0.0 to 1.0 and red, green, blue. They are in rising order | the colour, then black |
| `pattern` | `checker`, `circles`, `rings`, `spots`, `gradient`, `squares`, `marble`, `softmarble`, `blurb`, `mandel`, `wood`, `angular` or `none`. It gives a number from 0.0 to 1.0 for each point, which chooses the colour from the colour map | `none` |
| `reflect` | how much red, green, blue is mirrored | 0 0 0 |
| `diffuse` | how much the lamps count | 0.8 |
| `ambient` | light that is always there | 0.2 |
| `phong` | strength of the bright spots | 0.3 |
| `phongsize` | their tightness | 10.0 |
| `filter` | how much red, green, blue goes through | 0 0 0 |
| `ior` | how much light is bent | |

A texture can also lay an IFF, TGA or PPM picture on the body.

## Open questions and notes

The ending `.rlt` was not found in the two packages. It is known here only from TrID's list.

## Sources

- [RayLab 1.0](https://aminet.net/gfx/3d/RayLab.readme)
- [RayLab for WarpOS](https://aminet.net/gfx/3d/raylabwos.readme)
- [TrID's list](https://mark0.net/soft-trid-deflist-r.html)
