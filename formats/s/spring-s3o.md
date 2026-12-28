---
id: spring-s3o
name: "Spring 3D object (S3O)"
also_known_as: ["S3O", "Spring unit"]
kinds: ["3D model or scene"]
extensions: ["s3o"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Spring project"]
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
needs: ["date"]
---

# Spring 3D object (S3O)

A unit or building for games made with the Spring engine, a free engine for real-time strategy games. A model is a tree of pieces, such as a tank with a turret and a barrel, so that a script can turn the pieces separately. The file also names two textures.

## How to recognise it

The file begins with the eleven letters and spaces `Spring unit` and a zero byte.

## Versions and variants

Only version 0 is known from the sources read. The engine refuses any other version.

## What opens it

| Program | What it does |
|---|---|
| Spring engine | the games made with it load the files directly; the source is open |
| s3o.py | a Python module of the makers of Zero-K, which reads and writes the files and turns them into Wavefront OBJ and back |

Add-ons for Blender exist too; none was opened for this page.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [s3o.h](https://github.com/spring/spring/blob/2925abc99980eb3b08f421a6a45a184938611c40/rts/Rendering/Models/s3o.h) in the source of the engine: the structures, with comments
- [S3OParser.cpp](https://github.com/spring/spring/blob/2925abc99980eb3b08f421a6a45a184938611c40/rts/Rendering/Models/S3OParser.cpp): the reader of the engine
- [s3o.py](https://github.com/ZeroK-RTS/SpringRTS-Tools/blob/dec0b3492986b43e2565bf6f511bbc046f5996bf/obj2s3o/s3o.py) in the tools of Zero-K: a second reader, and a writer

## Samples

- [Models of Beyond All Reason](https://github.com/beyond-all-reason/Beyond-All-Reason/tree/14d259fac448067ba3ae06afcc0f521d9737a551/objects3d), a game that began on the Spring engine: [`airbomb.s3o`](https://github.com/beyond-all-reason/Beyond-All-Reason/blob/14d259fac448067ba3ae06afcc0f521d9737a551/objects3d/airbomb.s3o), [`SimpleFlare.s3o`](https://github.com/beyond-all-reason/Beyond-All-Reason/blob/14d259fac448067ba3ae06afcc0f521d9737a551/objects3d/SimpleFlare.s3o) and many more

## Original software

- [Spring engine 106.0](https://archive.org/details/springrtswin), Windows, with its source and the lobby program
- [Spring engine, source](https://github.com/spring/spring/tree/106.0), version 106.0
- [Recoil](https://github.com/beyond-all-reason/RecoilEngine/releases), the engine that carries Spring on
- [Gundam mod](https://archive.org/details/Gundam-Spring-RTS), Windows, 2010
- [Star Wars mod with the engine](https://archive.org/details/Starwars_spring_rts), Windows, 2010

## Related formats

- [Spring map and map tiles (SMF, SMT)](../s/spring-map.md) is the landscape of the same engine.
- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md) is what the tool converts to and from.

## Technical specification

All numbers are little-endian. All offsets count from the start of the file.

**Header, 52 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `Spring unit` and a zero byte |
| 12 | 4 | version, 0 |
| 16 | 4 | radius of the sphere that is used for collisions, float |
| 20 | 4 | height of the whole object, float |
| 24 | 12 | x, y, z of the middle, counted from the origin, three floats; the origin lies on the ground |
| 36 | 4 | offset of the root piece |
| 40 | 4 | offset of collision data; 0, not used |
| 44 | 4 | offset of the name of the first texture, 0 if there is none |
| 48 | 4 | offset of the name of the second texture, 0 if there is none |

**Piece, 52 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the name |
| 4 | 4 | number of child pieces |
| 8 | 4 | offset of a list with the offsets of the child pieces, 32 bits each |
| 12 | 4 | number of corners |
| 16 | 4 | offset of the corners |
| 20 | 4 | kind of corner, 0 |
| 24 | 4 | kind of faces: 0 triangles, 1 strips of triangles, 2 quads |
| 28 | 4 | number of indexes |
| 32 | 4 | offset of the indexes, 32 bits each |
| 36 | 4 | offset of collision data; 0, not used |
| 40 | 12 | x, y, z of the piece, counted from its parent, three floats |

**Corner, 32 bytes:** position (three floats), normal (three floats), texture coordinates u and v (two floats).

Names end with a zero byte. Indexes start at 0. In a strip, the index −1 ends the strip. The engine turns every triple of indexes in a strip into a triangle without changing the order of every second one.

## Open questions and notes

- The engine sets a normal that is not a valid number to zero.
- The Python module does not convert strips.
- The wiki of the engine refuses automatic readers, so it was not opened for this page.

## Sources

- [s3o.h](https://github.com/spring/spring/blob/2925abc99980eb3b08f421a6a45a184938611c40/rts/Rendering/Models/s3o.h)
- [S3OParser.cpp](https://github.com/spring/spring/blob/2925abc99980eb3b08f421a6a45a184938611c40/rts/Rendering/Models/S3OParser.cpp)
- [s3o.py](https://github.com/ZeroK-RTS/SpringRTS-Tools/blob/dec0b3492986b43e2565bf6f511bbc046f5996bf/obj2s3o/s3o.py)
