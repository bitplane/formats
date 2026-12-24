---
id: slab6-voxel-formats
name: "Ken Silverman's voxel formats (VOX, KVX, KV6)"
also_known_as: ["SLAB6 VOX", "Build engine KVX", "Voxlap KV6", "Kvxl"]
kinds: ["3D model or scene"]
extensions: ["vox", "kvx", "kv6"]
mime_types: []
platforms: ["MS-DOS", "Windows"]
developers: ["Ken Silverman"]
first_released: "<=1997"
date_basis: "sourced limit: the maker says that he designed KVX for the games Shadow Warrior and Blood, both of 1997; the other two formats have no known year"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Ken Silverman's voxel formats (VOX, KVX, KV6)

Three formats for models made of small cubes (voxels) by Ken Silverman, the author of the Build engine. VOX is a plain block of cubes. KVX keeps only the cubes that can be seen; it was made for the games Shadow Warrior and Blood. KV6 belongs to his later engine Voxlap and has full colours. His editor SLAB6 works with these formats.

## How to recognise it

KV6 begins with `Kvxl`. VOX and KVX have no mark. A VOX file is 12 + x × y × z + 768 bytes long, where x, y and z are its first three numbers. In KVX the first number is a length, the next three are the size.

The [MagicaVoxel VOX](../m/magicavoxel-vox.md) is another format with the same ending; it begins with `VOX ` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SLAB6 | the maker's editor, Windows |
| Goxel | reads and writes KVX and KV6 |
| JFBuild | the Build engine for present-day systems, reads all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Part of the maker's own text, with notes by someone else: [gist by falkreon](https://gist.github.com/falkreon/8b873ec6797ffad247375fc73614fd08)
- Loaders in a version of the maker's engine: [mdsprite.c](https://github.com/jonof/jfbuild/blob/3aabf6352c08a1b0c1efa7c42b017f73840e0f19/src/mdsprite.c)
- An independent reader and writer of KVX and KV6: [voxlap.c](https://github.com/guillaumechereau/goxel/blob/33be5c8ed826105ab35746f893065e9ef00d3134/src/formats/voxlap.c)

## Samples

None recorded yet.

## Original software

- SLAB6 and other tools: [Ken Silverman's projects page](http://advsys.net/ken/download.htm)

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The z axis points down. Palettes have 256 colours, red, green, blue, with values from 0 to 63.

**VOX:** the size in x, y and z (4 bytes each), one byte for each cube, with z running fastest, then y, then x, and a palette. The value 255 is empty.

**KVX:** one block for the full size and as a rule four more, each half as large as the last. The palette is at the end of the file. A block:

| Size | Meaning |
|---|---|
| 4 | length of the rest of the block |
| 4 each | size in x, y and z |
| 4 each | pivot in x, y and z, times 256 |
| 4 × (x + 1) | offsets for each x. The first is the length of this table and the next together |
| 2 × x × (y + 1) | offsets for each column, counted within its x |
| rest | columns |

A column is a row of pieces. A piece has the z of its top (1 byte), its length (1), a byte for the faces that can be seen, and one palette number per cube. A column ends where the next one begins.

**KV6**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `Kvxl` |
| 4 | 12 | size in x, y and z |
| 16 | 12 | pivot in x, y and z, floating point |
| 28 | 4 | number of cubes, n |
| 32 | 8 × n | cubes |
|  | 4 × x | number of cubes for each x |
|  | 2 × x × y | number of cubes for each column |

A cube has 3 bytes of colour (blue, green, red), 1 byte that the text gives as 128, 2 bytes for z, 1 byte for the faces that can be seen and 1 byte for the direction of the surface. Since June 2007 a palette may follow, with `SPal` in front, so that a palette can be found again; programs may ignore it.

**Faces that can be seen:** 16 is the top, 32 the bottom; 1, 2, 4 and 8 are the four sides. The inside of a model is not stored. A reader that wants it fills the space between a cube without a top face and the one above it.

## Open questions and notes

- The years of the two games are from Wikipedia: [Shadow Warrior](https://en.wikipedia.org/wiki/Shadow_Warrior_%281997_video_game%29), [Blood](https://en.wikipedia.org/wiki/Blood_%28video_game%29).

## Sources

- [Blood (video game)](https://en.wikipedia.org/wiki/Blood_%28video_game%29)
- [Shadow Warrior (1997 video game)](https://en.wikipedia.org/wiki/Shadow_Warrior_%281997_video_game%29)
- [gist by falkreon](https://gist.github.com/falkreon/8b873ec6797ffad247375fc73614fd08)
- [mdsprite.c](https://github.com/jonof/jfbuild/blob/3aabf6352c08a1b0c1efa7c42b017f73840e0f19/src/mdsprite.c)
- [voxlap.c](https://github.com/guillaumechereau/goxel/blob/33be5c8ed826105ab35746f893065e9ef00d3134/src/formats/voxlap.c)
