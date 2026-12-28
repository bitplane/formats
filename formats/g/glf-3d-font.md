---
id: glf-3d-font
name: "GLF 3D font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["glf"]
mime_types: []
platforms: []
developers: ["Roman Podobedov"]
first_released: "<=2001"
date_basis: "sourced limit: the author's library, version 1.4, is dated 18 May 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "platform", "original software"]
---

# GLF 3D font

Letters as flat shapes made of triangles, ready for a 3D card. The file also has the outlines, so that a program can draw hollow letters or give them depth.

## How to recognise it

The first three bytes are `GLF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [wxMacMolPlt](https://github.com/brettbode/wxmacmolplt) | shows molecules; contains the author's library, GLF 1.4, which loads and draws these fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Roman Podobedov, [GLF 3D font file format description, version 0.1](http://www.paulbourke.net/dataformats/glf/), on the pages of Paul Bourke
- The author's library, version 1.4: [`glf.cpp`](https://github.com/brettbode/wxmacmolplt/blob/8370a855e2cf5aa13b55af467fd599f3d4be954a/src/glf.cpp)

## Samples

- [`arial1.glf`](https://github.com/brettbode/wxmacmolplt/blob/8370a855e2cf5aa13b55af467fd599f3d4be954a/resources/fonts/arial1.glf) (28,623 bytes), in the source of wxMacMolPlt

## Original software

Not found. The author's library, which draws the fonts, is linked under Sources. The program that makes them was not found; the titles of archive.org were searched for "GLF" together with "font" or "library".

## Related formats

None known.

## Technical specification

The header has 128 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `GLF` |
| 3 | 96 | name of the font |
| 99 | 1 | number of characters |
| 100 | 28 | not used |

Then come the characters, one after the other:

| Size | Meaning |
|---|---|
| 1 | code |
| 1 | number of points |
| 1 | number of triangles |
| 1 | number of outlines |
| points × 8 | x and y of each point, floating point (4 bytes each, low byte first), from −1 to 1 |
| triangles × 3 | the three points of each triangle, 1 byte each |
| outlines × 1 | the last point of each outline |

An outline takes the points from the one after the last outline's end up to its own last point. Points are counted from 0. The end of an outline is joined to its start.

## Open questions and notes

- The byte order and the counting from 0 are from the library. The description leaves them out.
- The library refuses a file that has the same character twice.
- Description and library are by the same author.

## Sources

- [GLF 3D font file format description](http://www.paulbourke.net/dataformats/glf/)
- Date: [`glf.cpp`](https://github.com/brettbode/wxmacmolplt/blob/8370a855e2cf5aa13b55af467fd599f3d4be954a/src/glf.cpp)
