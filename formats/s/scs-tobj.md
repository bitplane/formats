---
id: scs-tobj
name: "SCS texture object (TOBJ)"
also_known_as: []
kinds: ["texture"]
extensions: ["tobj"]
mime_types: []
platforms: ["Windows"]
developers: ["SCS Software"]
first_released: "<=2017"
date_basis: "sourced limit: [tobj.h](https://github.com/mwl4/ConverterPIX/blob/a447b6c5bd91b3a9f4fa6662eb98791f22cebf0f/src/structs/tobj.h) of ConverterPIX, dated 2017"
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

# SCS texture object (TOBJ)

A small file that says how a texture is used in Euro Truck Simulator 2 and American Truck Simulator. The picture itself lies in another file, to which it points.

## How to recognise it

The first four bytes are `01 0A B1 70`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ConverterPIX](https://github.com/mwl4/ConverterPIX/tree/a447b6c5bd91b3a9f4fa6662eb98791f22cebf0f) (C++, source on GitHub) | reads the file when it converts models of these games |
| [TOBJEditor](https://github.com/MatthijsdeGoede/TOBJEditor/blob/9056e1f6fa94ebcd45acc27fdeec0e02120baa7f/README.md) (source on GitHub) | makes and edits the file |

## Documentation

- [tobj.h](https://github.com/mwl4/ConverterPIX/blob/a447b6c5bd91b3a9f4fa6662eb98791f22cebf0f/src/structs/tobj.h): the header
- [texture_object.cpp](https://github.com/mwl4/ConverterPIX/blob/a447b6c5bd91b3a9f4fa6662eb98791f22cebf0f/src/texture/texture_object.cpp): how it is read
- [README](https://github.com/MatthijsdeGoede/TOBJEditor/blob/9056e1f6fa94ebcd45acc27fdeec0e02120baa7f/README.md) of TOBJEditor: what the file is for

## Samples

None recorded yet.

## Original software

- [Demo of Euro Truck Simulator 2](https://eurotrucksimulator2.com/demo.php), from the maker by way of Steam

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the pictures it points to

## Technical specification

The header has 40 bytes, little-endian:

| Offset | Meaning |
|---|---|
| 0 | the four bytes above |
| 24 | type: 2 normal, 5 cube |
| 26, 27 | filter when enlarged and when made smaller: 0 nearest, 1 linear, 3 default |
| 28 | filter between sizes: 0 nearest, 1 trilinear, 2 none, 3 default |
| 30, 31, 32 | what happens beyond the edge in each direction: 0 repeat, 1 clamp, 2 clamp to edge, 3 clamp to border, 4 mirror, 5 mirror and clamp, 6 mirror and clamp to edge |
| 33 | 0 compressed, 1 not |
| 35 | anisotropic filter: 0 yes, 1 no |
| 38 | colour space: 0 sRGB, 1 linear |

Then follow for each texture the length of its path (32 bits), an unknown 32-bit number and the path.

## Open questions and notes

None recorded yet.

## Sources

- [tobj.h](https://github.com/mwl4/ConverterPIX/blob/a447b6c5bd91b3a9f4fa6662eb98791f22cebf0f/src/structs/tobj.h)
- [texture_object.cpp](https://github.com/mwl4/ConverterPIX/blob/a447b6c5bd91b3a9f4fa6662eb98791f22cebf0f/src/texture/texture_object.cpp)
- [README](https://github.com/MatthijsdeGoede/TOBJEditor/blob/9056e1f6fa94ebcd45acc27fdeec0e02120baa7f/README.md)
