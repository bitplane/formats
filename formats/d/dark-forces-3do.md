---
id: dark-forces-3do
name: "Dark Forces 3D object (3DO)"
also_known_as: ["Jedi engine 3DO"]
kinds: ["3D model or scene"]
extensions: ["3do"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["LucasArts"]
first_released: "<=1995"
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

# Dark Forces 3D object (3DO)

Objects in the game Star Wars: Dark Forces that are true 3D models and not flat pictures: ships, machines, bridges. The file is text. It was made from ASC files of 3D Studio.

## How to recognise it

The first line is `3DO` and a version, for example `3DO 1.2`. The next is `3DONAME`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The Force Engine | a new engine for the original game files; its source is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DF Specs: 3DO files](https://bitcores.neocities.org/df_specs/s_3do.htm)
- [The Force Engine: the reader](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/modelAsset_jedi.cpp)

## Samples

None recorded yet.

## Original software

- [Star Wars: Dark Forces](https://archive.org/details/Star_Wars_-_Dark_Forces_1995_LucasArts_K-4984) (LucasArts, 1995) for DOS, the CD
- [Star Wars: Dark Forces, a German demo](https://archive.org/details/dfdemo_g) (January 1995)

None of them was opened for this page.

## Related formats

- [Dark Forces movement (VUE)](../d/dark-forces-vue.md): the movements of these objects
- [Ultimate Stunts model (GLB, GL)](../u/ultimate-stunts-model.md): another format with the ending `.3do`

## Technical specification

A `#` begins a comment. The file starts with a header:

| Line | Meaning |
|---|---|
| `3DO 1.2` | version: 1.2, 1.20 or 1.30 |
| `3DONAME name` | name |
| `OBJECTS n` | number of parts |
| `VERTICES n`, `POLYGONS n` | totals over all parts |
| `PALETTE name` | a palette |
| `TEXTURES n` | number of textures, then a line `TEXTURE: file.BM` for each |

Each part follows with:

1. `OBJECT "name"`.
2. `TEXTURE` and the number of its texture from 0, or -1 for none.
3. `VERTICES` and their number. Each line is a number, a colon, and x, y, z.
4. `TRIANGLES` or `QUADS` and their number. Each line is a number, a colon, three or four point numbers from 0, a colour from 0 to 255 and the kind of shading.
5. If there is a texture, `TEXTURE VERTICES` with x and y from 0 to 1, and `TEXTURE TRIANGLES` or `TEXTURE QUADS`. These list the texture points for each face, in the same order as the faces.

The corners run clockwise when you look at the front.

| Shading | Meaning |
|---|---|
| `FLAT` | one colour |
| `GOURAUD` | light changes smoothly over the face |
| `VERTEX` | only the points are drawn |
| `TEXTURE` | texture |
| `GOURTEX` | texture with smooth light |
| `PLANE` | a level texture, treated like a floor |

## Open questions and notes

- Some files of the game have fewer parts than the header says. The Force Engine accepts them.
- What the line `PALETTE` does isn't known. The description says that the palettes named there don't match the files of the game.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars:_Dark_Forces>
- [DF Specs: 3DO files](https://bitcores.neocities.org/df_specs/s_3do.htm)
- [The Force Engine: the reader](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/modelAsset_jedi.cpp)
