---
id: daz-hd-morph-dhdm
name: "DAZ High Definition Morph (DHDM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["dhdm"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["DAZ 3D"]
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
needs: ["samples", "date", "official document"]
---

# DAZ High Definition Morph (DHDM)

A DHDM file holds the fine detail of a morph for DAZ Studio: wrinkles, veins and the like, as small movements of vertices that only exist after the mesh has been subdivided. It belongs to a [DSF](../d/daz-dson-dsf-duf.md) file with the coarse part of the same morph. By the maker's list of endings, DAZ Studio reads it since version 4.6.

## How to recognise it

- The file begins with `D0 D0 D0 D0`, then the number of levels, then `00 00 80 3F` (the number 1.0 as a float), then the number of levels again.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DAZ Studio | the original program |
| dhdm (C++, Eelco Dolstra) | applies the morph to a mesh from a DSF file and writes displacement pictures or a subdivided mesh |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- No description by the maker was found; [its list of endings](http://docs.daz3d.com/public/software/dazstudio/4/referenceguide/tech_articles/file_extensions/start) only gives the name.
- The source of the reader: [dhdm.cc](https://github.com/edolstra/dhdm/blob/52f1a248b22ac1a7a7f3f974ca5a18446f6e91de/src/dhdm.cc)

## Samples

None recorded yet.

## Original software

DAZ Studio is offered by its maker, DAZ 3D.

## Related formats

- [DAZ Studio DSON (DSF, DUF)](../d/daz-dson-dsf-duf.md)

## Technical specification

Lowest byte first.

**Header:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | bytes `D0 D0 D0 D0` |
| 4 | 4 | number of levels |
| 8 | 4 | bytes `00 00 80 3F` |
| 12 | 4 | number of levels again |

**Then for each level,** beginning with level 1:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of faces of the coarse mesh; the same in all levels |
| 4 | 4 | number of this level |
| 8 | 4 | number of moved vertices in this level |
| 12 | 4 | size of the data that follow, in bytes |

The data are a row of blocks, one for each coarse face that is changed: number of the face (4 bytes), number of entries (4 bytes), then the entries. An entry has 14 bytes in levels 1 to 3 and 16 bytes from level 4 on:

| Levels 1 to 3 | From level 4 on | Meaning |
|---|---|---|
| 4 | 4 | movement x, float |
| 1 | – | place, high byte (the low byte is 0) |
| – | 1 | 0 |
| – | 2 | place, 16 bits |
| 1 | 1 | (level + 1) × 16 |
| 4 | 4 | movement y, float |
| 4 | 4 | movement z, float |

The 16 bits of the place name a corner of a small face. From the top: 2 bits for each level give the number of the small face within the coarse one, the next 2 bits its corner (0 to 3), the rest is not used. At level 1 the first 2 bits are thus the corner of the coarse face in which the small face lies. The small faces are numbered as in Pixar's OpenSubdiv library, with Catmull-Clark subdivision.

**The direction of a movement** is relative to the coarse face. The reader takes the normal *n* of the coarse face at its first corner. At the corner *c* in which the small face lies, it takes *a*, the direction from *c* to the corner before it. Then x runs along *a*, y along *n*, and z against the cross product of *n* and *a*. The movement is added to the vertex after the subdivision of that level, before the next level is made.

## Open questions and notes

- Everything here comes from one reader; it stops with an error if one of the fixed values is different. A web search in December 2026 found programs that write such files, but no other source with the layout was opened.
- What the marker (level + 1) × 16 means to DAZ Studio is not known.

## Sources

- [dhdm: dhdm.hh](https://github.com/edolstra/dhdm/blob/52f1a248b22ac1a7a7f3f974ca5a18446f6e91de/src/dhdm.hh)
- [dhdm: subdivide.cc](https://github.com/edolstra/dhdm/blob/52f1a248b22ac1a7a7f3f974ca5a18446f6e91de/src/subdivide.cc)
- [dhdm: README](https://github.com/edolstra/dhdm/blob/52f1a248b22ac1a7a7f3f974ca5a18446f6e91de/README.md)
- [its list of endings](http://docs.daz3d.com/public/software/dazstudio/4/referenceguide/tech_articles/file_extensions/start)
- [dhdm.cc](https://github.com/edolstra/dhdm/blob/52f1a248b22ac1a7a7f3f974ca5a18446f6e91de/src/dhdm.cc)
