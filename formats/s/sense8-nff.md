---
id: sense8-nff
name: "Sense8 NFF (WorldToolKit)"
also_known_as: ["Neutral File Format", "WTK NFF"]
kinds: ["3D model or scene"]
extensions: ["nff"]
mime_types: []
platforms: ["Windows"]
developers: ["Sense8"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Sense8 NFF (WorldToolKit)

The text format for objects of WorldToolKit, a library for virtual reality programs by the company Sense8. A file holds one or more objects made of points and polygons, and says how pictures are laid on the polygons.

It shares its name and ending with the older [Neutral File Format (NFF)](../n/neutral-file-format.md) for ray tracers, but not the layout.

## How to recognise it

The first line is the word `nff`. A second line may give the version, such as `version 2.0`.

## Versions and variants

| Version | What changed |
|---|---|
| 1.6 | the first version with a number |
| 1.7 | shading is switched with `=on` and `=off` instead of `=flat` and `=none` |
| 2.0 | points may have normals; the word `distinct` was removed |

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library; reads objects, colours, normals and texture names |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Sense8: description of version 2.0, 1993](https://paulbourke.net/dataformats/nff/nff2.html)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/NFF/NFFLoader.cpp)

## Samples

None recorded yet.

## Original software

- [WorldToolKit for Windows, demo 1.01](https://archive.org/details/Sense8_WorldToolKit_Demo_1) (Sense8, 7 June 1994)

The demo comes with models, by its description. The setup keeps its files in one packed file, so whether they are of this kind isn't known.

## Related formats

- [Neutral File Format (NFF)](../n/neutral-file-format.md): same ending, different format

## Technical specification

Comments start with `//`. After the first lines the file may give a starting view with `viewpos x y z` and `viewdir x y z`. Then the objects follow, each with these parts:

1. a line with the name, and optionally `shading=on` or `shading=off`
2. the number of points
3. one line per point: `x y z`, optionally followed by `norm x y z`, or by the letter `N` to have the normal computed
4. the number of polygons
5. one line per polygon

A polygon line has the number of corners, the numbers of the points (counted from 0), a colour, and then optional words:

| Word | Meaning |
|---|---|
| `both` | the polygon can be seen from both sides |
| `_v_name` | a picture, shown as it is |
| `_s_name` | a picture that is shaded by the light |
| `_t_name` | a picture whose black pixels are transparent |
| `rot v`, `scale v`, `trans u v`, `mirror` | how the picture is laid on; the angle is in radians |
| `id=n` | a number for the program |
| `-name` | the polygon is a portal to another scene |

The corners run counter-clockwise when seen from the front. Mirroring is done first, then turning, scaling and moving. A colour is a hexadecimal number with 12 bits, `0xrgb`, with red in the highest four bits. A number with 24 bits, `0xrrggbb`, is allowed too, but is cut down to 12 bits when the file is read.

## Open questions and notes

Assimp reads more than the description of version 2.0 has: a line `mtable` with the name of a separate table of materials, and for points a colour in hexadecimal and texture coordinates after `uv`. It takes a colour with up to three digits as 12 bits and a longer one as 24 bits. It ignores the words for turning, scaling, moving and mirroring a picture.

The copyright in the text is from 1993; when the format was first used isn't known.

## Sources

- [Sense8: description of version 2.0, 1993](https://paulbourke.net/dataformats/nff/nff2.html)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/NFF/NFFLoader.cpp)
