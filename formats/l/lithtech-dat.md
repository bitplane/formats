---
id: lithtech-dat
name: "LithTech world (DAT)"
also_known_as: ["LithTech DAT", "LithTech map", "Jupiter world"]
kinds: ["3D model or scene"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Monolith Productions"]
first_released: "<=1998"
date_basis: "sourced limit: the year of Shogo and Blood II, whose worlds have version 56"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# LithTech world (DAT)

A finished game world of the LithTech engine of Monolith Productions, used by games such as Shogo, Blood II, No One Lives Forever, Aliens versus Predator 2 and Combat Arms. The file holds the meshes of the rooms and of everything that moves, the objects of the game with their settings, and light maps or prepared drawing data. The level editor's own text form of a world is called LTA.

## How to recognise it

The first four bytes are the version as a little-endian number: 66 (`42 00 00 00`), 70 (`46 00 00 00`), 85 (`55 00 00 00`) or 86 (`56 00 00 00`). A second and further positions in the file follow at once. The ending `.dat` says nothing.

## Versions and variants

| Version | Known from | Mark of the layout |
|---|---|---|
| 56 | Shogo and Blood II | not described here; the LTA converter keeps it in a branch of its own |
| 66 | No One Lives Forever | two positions in the head, world meshes with light map sizes and texture vectors |
| 70 | Aliens versus Predator 2 | as 66, with parts in another order and larger numbers |
| 85 | Combat Arms and other games of the Jupiter engine | six positions in the head, short world meshes, a separate section of drawing data |
| 86 | not named by the plug-in | read by the same code as 85 |

## What opens it

| Program | What it does |
|---|---|
| DAT-Reader | shows worlds of versions 66 and 70 and saves OBJ files |
| LTWorldConverter | turns version 70 into the text form LTA |
| Blender add-on blender-lithtech-dat-import | reads version 85 |
| Noesis with the plug-ins fmt_lithTech_dat66, dat85 and dat86 | reads the world meshes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The engine's own code in ltjs, a further development of the released engine: [`de_mainworld.cpp`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/world/src/de_mainworld.cpp) reads one world mesh of the Jupiter engine.
- The tool that writes such worlds: [`PCWorldPacker.cpp`](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/tools/PreProcessor/Packer_PC/PCWorldPacker.cpp) in lithtech. Not read for this page.
- [`worldbsp.cpp`](https://github.com/nolffan/nolfsrc/blob/4e5ec5fbcee4fa8058cfea60e790f54b8022d9e6/src/engine/server/worldbsp.cpp) in nolfsrc, the program of No One Lives Forever built again from source. Not read for this page.
- Structure of version 85 written for Kaitai Struct: [lithtech_dat.ksy](https://github.com/leoschur/kaitai_lithtech_dat_struct/blob/563d4de2915cc0a0232d0eec840bfb7990d522ec/lithtech_dat.ksy).
- Readers of versions 66 and 70 in C#: [WorldReader.cs](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/Assets/Scripts/DATv70/WorldReader.cs), [WorldBsp.cs](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/Assets/Scripts/DATv70/WorldBsp.cs), [WorldPoly.cs](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/Assets/Scripts/DATv70/WorldPoly.cs).
- Reader of version 70 in Pascal: [ltworldreader.pas](https://github.com/thecanonmaster/LTWorldConverter/blob/42aaaa7d074069f0ac89e0b48425aba0537bdf77/ltworldreader.pas), [ltworlddata.pas](https://github.com/thecanonmaster/LTWorldConverter/blob/42aaaa7d074069f0ac89e0b48425aba0537bdf77/ltworlddata.pas), [ltworldobject.pas](https://github.com/thecanonmaster/LTWorldConverter/blob/42aaaa7d074069f0ac89e0b48425aba0537bdf77/ltworldobject.pas).
- Noesis plug-ins: [version 66](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_lithTech_dat66.py), [version 85](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_lithTech_dat85.py), [version 86](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_lithTech_dat86.py).

## Samples

None recorded yet.

## Original software

[lithtech](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/README.md) holds the source code of the Jupiter engine, which by its README was released under the GPL, with the maker's tools, among them the [level editor DEdit](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/DEdit) and the [program that makes the finished worlds](https://github.com/jsj2008/lithtech/tree/0eab18289bed72879eddb648d3311075b108cf46/tools/PreProcessor).

Games with such files at the Internet Archive:

- [Shogo: Mobile Armor Division](https://archive.org/details/shogo-mobile-armor-division-win) (1998)
- [Blood II: The Chosen](https://archive.org/details/blood-ii-the-chosen_202605) (1998)
- [The Operative: No One Lives Forever](https://archive.org/details/The_Operative_No_One_Lives_Forever_USA) (2000)
- [No One Lives Forever 2](https://archive.org/details/No_One_Lives_Forever_2_A_Spy_in_H.A.R.M.s_Way_USA) (2002)

None of them was opened for this page.

## Related formats

- [LithTech model (ABC)](../l/lithtech-abc.md) and [LithTech binary model (LTB)](../l/lithtech-ltb.md): models of the same engine
- [LithTech DTX texture](../l/lithtech-dtx.md): its textures

## Technical specification

All numbers are little-endian; vectors are three 32-bit floats. A text is a 16-bit length and that many characters, unless something else is said.

### Head, versions 66 and 70

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version |
| 4 | 4 | position of the objects |
| 8 | 4 | position of the drawing data (light maps) |
| 12 | 32 | eight numbers, meaning not known |
| 44 | 4 | length n of the information text |
| 48 | n | information text |
|  | 4 | float: grid size of the light maps |
|  | 12 | lowest corner of the world |
|  | 12 | highest corner of the world |

The world tree follows: lowest and highest corner again, a 32-bit number of nodes, a 32-bit terrain depth, and one bit per node, taken from the lowest bit of each byte upwards. A set bit means that the node is split, and its children follow at once. The Noesis plug-in does not decode this tree but steps over it with a table of sizes, so it stops at worlds whose number of nodes it does not know. Then comes the 32-bit number of world meshes.

### World mesh, versions 66 and 70

Position of the next mesh (4 bytes), 32 bytes not known, 4 bytes of flags, 4 bytes not known, and the name. Then come twelve 32-bit numbers:

| Number | Counts |
|---|---|
| 1 | points |
| 2 | planes |
| 3 | surfaces |
| 4 | portals |
| 5 | polygons |
| 6 | leaves |
| 7 | corners of all polygons |
| 8 | size of the visibility lists |
| 9 | leaf lists |
| 10 | nodes |
| 11, 12 | not known |

The lowest corner, highest corner and position of the mesh follow (36 bytes), the length of all texture names, the number of textures, and the names, each ended by a zero byte. After that:

- For each polygon two bytes with its number of corners. The first byte holds the usual count. The Noesis plug-in adds the second one to it; the Pascal reader takes only the first.
- The leaves: a 16-bit number of lists, each with a 16-bit portal, a 16-bit size and that many bytes. The value 65535 stands for the number of another leaf instead, 16 bits. Then a 32-bit count with 4 bytes each, and 4 bytes more.
- The planes, 16 bytes each: normal and distance.
- The surfaces: three vectors that lay the texture on the plane (start, direction across, direction down), a 16-bit texture number, in version 66 four bytes that the readers skip, 4 bytes of flags, 4 bytes not known, one byte that is not 0 if two texts follow (effect and its parameter), and 16 bits of texture flags.
- In version 70 the points, 12 bytes each, and then the polygons. In version 66 the polygons come first and then the points, 24 bytes each with position and normal.
- The nodes, 14 bytes each: a 32-bit polygon, a 16-bit leaf, and two 32-bit children.
- The portals: a name and 34 bytes, by the Pascal reader; the Noesis plug-in counts 30.

A polygon holds its centre (12 bytes), width and height of its light map (16 bits each), a 16-bit count with 4 bytes each, then the surface and the plane. These two numbers have 32 bits in version 70 and 16 bits in version 66. Three more vectors for the texture stand before the corners in version 70. Each corner takes five bytes: a 16-bit point and a colour of red, green and blue.

### Head, versions 85 and 86

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version |
| 4 | 4 | position of the objects |
| 8 | 4 | position of the "blind" data |
| 12 | 4 | position of the light grid |
| 16 | 4 | position of the collision data |
| 20 | 4 | position of the particle blockers |
| 24 | 4 | position of the drawing data |
| 28 | 32 | eight numbers kept for later |
| 60 | 4 | length n of the information text |
| 64 | n | information text |
|  | 12 | lowest corner of the world |
|  | 12 | highest corner of the world |
|  | 12 | shift of the world |

The world tree follows as above: two corners, number of nodes, terrain depth, and the bits, which take (number of nodes / 8, rounded down) + 1 bytes. Then comes the number of world meshes.

A world mesh is shorter here: 4 zero bytes, flags, name, ten numbers (points, planes, surfaces, unused, polygons, unused, corners of all polygons, two unused, nodes), three vectors and the texture names as above. One byte per polygon gives its number of corners. Then follow planes (16 bytes), surfaces (8 bytes: 32-bit flags, 16-bit texture, 16-bit texture flags), polygons (32-bit surface, 32-bit plane, and one 32-bit point per corner), nodes (14 bytes) and points (12 bytes). The number of the root node and a 32-bit zero close the mesh. In a node, the child -1 means "inside" and -2 "outside".

### Drawing data, version 85

A 32-bit number of blocks. A block has a centre and half its size, then five lists, each after a 32-bit count, and a list of light groups:

- Sections: two texture names, a byte for the kind of shading, the number of triangles, the name of an effect, and a light map (width, height, length and packed bytes).
- Corners of 68 bytes: position, two pairs of texture coordinates, 4 bytes of colour, normal, tangent and binormal.
- Triangles: three 32-bit corners and the number of the polygon.
- Sky portals and occluders: a byte with the number of points, the points and a plane; an occluder has 4 bytes more.

The blocks end with a byte of flags and the numbers of two child blocks. The same kind of blocks follows for each moving mesh, after its name.

### Objects

The objects stand at their own position: a 32-bit count, then for each object a 16-bit length, the name of its class, and a 32-bit number of settings. A setting has a name, a byte for its kind, 4 bytes of flags, a 16-bit length and the value.

| Kind | Value |
|---|---|
| 0 | text |
| 1 | vector |
| 2 | colour, three floats |
| 3 | float |
| 4 | flags, 32 bits |
| 5 | yes or no, one byte |
| 6 | whole number, 32 bits |
| 7 | rotation, four floats x, y, z, w |

## Open questions and notes

- The readers of versions 66 and 70 share names and order, so they are probably not fully independent of each other. The Noesis plug-in was made without names for most fields and agrees with them in the sizes.
- The size of a portal differs between two readers (34 or 30 bytes after the name).
- What is new in version 86 is not described anywhere we looked.

## Sources

- [ltjs, `de_mainworld.cpp`](https://github.com/bibendovsky/ltjs/blob/46aca1800c8b8d6761bc9314dcd8330f82c77998/engine/runtime/world/src/de_mainworld.cpp)
- [nolfsrc, README](https://github.com/nolffan/nolfsrc/blob/4e5ec5fbcee4fa8058cfea60e790f54b8022d9e6/README.md)
- [lithtech, README](https://github.com/jsj2008/lithtech/blob/0eab18289bed72879eddb648d3311075b108cf46/README.md)
- Date: <https://en.wikipedia.org/wiki/LithTech>
- [ltworldtree.pas](https://github.com/thecanonmaster/LTWorldConverter/blob/42aaaa7d074069f0ac89e0b48425aba0537bdf77/ltworldtree.pas), the bits of the world tree
- [LTWorldConverter, README](https://github.com/thecanonmaster/LTWorldConverter/blob/42aaaa7d074069f0ac89e0b48425aba0537bdf77/README.md), versions 56 and 70
- [DAT-Reader, README](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/README.md), the games
- [blender-lithtech-dat-import, README](https://github.com/leoschur/blender-lithtech-dat-import/blob/d2a5537332871485ca47844f10e93aa303401b02/README.md), version 85 and Combat Arms
- [lithtech_dat.ksy](https://github.com/leoschur/kaitai_lithtech_dat_struct/blob/563d4de2915cc0a0232d0eec840bfb7990d522ec/lithtech_dat.ksy)
- [WorldReader.cs](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/Assets/Scripts/DATv70/WorldReader.cs)
- [WorldBsp.cs](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/Assets/Scripts/DATv70/WorldBsp.cs)
- [WorldPoly.cs](https://github.com/burmaraider/DAT-Reader/blob/59706e9c2b7e7a49fd81a2bbf92923f106ad9c47/Assets/Scripts/DATv70/WorldPoly.cs)
- [ltworldreader.pas](https://github.com/thecanonmaster/LTWorldConverter/blob/42aaaa7d074069f0ac89e0b48425aba0537bdf77/ltworldreader.pas)
- [ltworlddata.pas](https://github.com/thecanonmaster/LTWorldConverter/blob/42aaaa7d074069f0ac89e0b48425aba0537bdf77/ltworlddata.pas)
- [ltworldobject.pas](https://github.com/thecanonmaster/LTWorldConverter/blob/42aaaa7d074069f0ac89e0b48425aba0537bdf77/ltworldobject.pas)
- [version 66](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_lithTech_dat66.py)
- [version 85](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_lithTech_dat85.py)
- [version 86](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_lithTech_dat86.py)
