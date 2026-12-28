---
id: grim-fandango-3do
name: "Grim Fandango model (3DO)"
also_known_as: ["LucasArts MODL"]
kinds: ["3D model or scene"]
extensions: ["3do"]
mime_types: []
platforms: ["Windows"]
developers: ["LucasArts"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Grim Fandango model (3DO)

The characters and objects of the adventure game Grim Fandango (1998) by LucasArts. A model is a tree of parts, each with a mesh. There is a binary form and a text form; ScummVM reads the text form for the demo of the game.

## How to recognise it

The binary form begins with the letters `LDOM`. The text form begins with `section: header` and a line `3do` with a version.

## Versions and variants

The binary form in the game and the text form have the same contents. Older games of LucasArts have other formats with the same ending: see [Dark Forces 3D object (3DO)](../d/dark-forces-3do.md).

## What opens it

| Program | What it does |
|---|---|
| ScummVM | plays the game and loads the models |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: [MODL, MultimediaWiki](https://wiki.multimedia.cx/index.php/MODL)
- ScummVM's loader: [model.cpp](https://github.com/scummvm/scummvm/blob/38b68a118dce2b247cfb0811f91748a509b61abb/engines/grim/model.cpp)

## Samples

None recorded yet.

## Original software

- [Grim Fandango, demo](https://archive.org/details/Grim_demo_big): `Grim_demo.zip` (103,507,439 bytes) with `Grim_demo/GDEMO001.LAB` (46,615,911 bytes) and the program, dated April 1998
- [Grim Fandango, demo 1.0](https://archive.org/details/grim_fandango_demo_v1.0): `CD_DIC.rar` (302,507,991 bytes)
- [Grim Fandango, Europe](https://archive.org/details/grim-a): 1998, images of both discs; `GRIMDATA/DATA000.LAB` (29,197,049 bytes) is one of the archives
- [Grim Fandango Remastered on Steam](https://store.steampowered.com/app/316790/): the new version of 2015, sold for Windows

The files are inside the `.LAB` archives and not visible in the file lists.

## Related formats

- [Grim Fandango font (LAF)](../g/grim-fandango-laf.md) is the font format of the same game.

## Technical specification

Numbers have the low byte first and take 4 bytes. A floating-point number also takes 4 bytes. Names have a fixed length. Indices count from 0.

**Start**

| Size | Meaning |
|---|---|
| 4 | `LDOM` |
| 4 | number of materials |
| 32 each | names of the materials |
| 32 | name of the model |
| 4 | not known |
| 4 | number of geometry sets |

A set has the number of its meshes and the meshes.

**A mesh:** name (32 bytes), 4 bytes not known, ways of drawing the geometry, the light and the texture, the numbers of points, texture points and faces. Then the points (three floating-point numbers), the texture points (two), extra light per point (one), 4 unknown bytes per point, the faces, the normals of the points (three numbers), a value for the shadow, 4 bytes not known, the radius, and 24 bytes not known.

**A face**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4 | type |
| 8 | 4 | way of drawing the geometry |
| 12 | 4 | way of drawing the light |
| 16 | 4 | way of drawing the texture |
| 20 | 4 | number of corners, n |
| 24 | 4 | not known |
| 28 | 4 | not 0: has a texture |
| 32 | 4 | not 0: has a material |
| 36 | 12 | not known |
| 48 | 4 | extra light, floating point |
| 52 | 12 | not known |
| 64 | 12 | normal |
| 76 | 4 × n | numbers of the points |
|  | 4 × n | numbers of the texture points, only with a texture |
|  | 4 | number of the material, only with a material |

**The tree** comes after 4 unknown bytes and the number of nodes. A node has a name (64 bytes), bits, 4 bytes not known, type, number of its mesh, depth, a mark for a parent, number of children, marks for a child and a brother, the pivot and the position (three numbers each), three angles (pitch, yaw, roll) and 48 bytes not known. Only when the marks are set do the numbers of parent, child and brother follow.

**End:** radius, the two corners of the box, the centre and the place where the model stands (three numbers each). The wiki names only the radius and the last of them.

## Open questions and notes

- The wiki writes the mark as `MODL`; the bytes in the file are in reverse order.
- The way the angles are put together was not checked for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/Grim_Fandango>
- [MODL, MultimediaWiki](https://wiki.multimedia.cx/index.php/MODL)
- [model.cpp](https://github.com/scummvm/scummvm/blob/38b68a118dce2b247cfb0811f91748a509b61abb/engines/grim/model.cpp)
