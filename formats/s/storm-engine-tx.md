---
id: storm-engine-tx
name: "Storm engine TX texture"
also_known_as: ["TX"]
kinds: ["raster", "texture"]
extensions: ["tx"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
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

# Storm engine TX texture

The texture format of the Storm engine, the engine of the Sea Dogs games. The engine's source was published, so the header is known from the game's own code.

## How to recognise it

There is no signature. Names often have two endings, like `ship.tga.tx`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Storm engine](https://github.com/storm-devs/storm-engine) | the published engine itself; loads the files |
| [seawolves](https://github.com/maxyo/seawolves) | a rebuild; loads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Storm engine, `texture.h`](https://github.com/storm-devs/storm-engine/blob/a68f43df197a50c5177f40209abc109f01f4b114/src/libs/renderer/src/texture.h): the header, with comments
- [Storm engine, `s_device.cpp`](https://github.com/storm-devs/storm-engine/blob/a68f43df197a50c5177f40209abc109f01f4b114/src/libs/renderer/src/s_device.cpp): how the engine loads it

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Captain Blood TXX texture](../c/captain-blood-txx.md): another texture format of the same engine
- [DirectDraw Surface](../d/directdraw-surface.md): uses the same blocks

## Technical specification

The header has six numbers of 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | flags: 1 = a palette follows, 2 = cube map |
| 4 | width |
| 8 | height |
| 12 | number of levels |
| 16 | pixel format, as a number of Direct3D 9 |
| 20 | length of the first level in bytes |
| 24 | palette, if flag 1 is set; otherwise pixels |

| Format | Pixels |
|---|---|
| 21 | A8R8G8B8 |
| 22 | X8R8G8B8 |
| 23 | R5G6B5 |
| 25 | A1R5G5B5 |
| 26 | A4R4G4B4 |
| 41 | 8 bits with palette |
| 50 | 8-bit grey |
| 60 | V8U8 (bump map) |
| 61 | L6V5U5 (bump map) |
| `DXT1` to `DXT5` | blocks |

In Direct3D's names the last letter is in the lowest bits. So in the file A8R8G8B8 is blue, green, red, opacity.

A palette has 256 colours of 4 bytes: red, green, blue and a byte of flags.

The levels follow each other, the largest first. Each has half the sides and a quarter of the bytes of the one before. A cube map is square and holds six faces one after another, each with all its levels. The order is +z, +x, −z, −x, +y, −y.

## Open questions and notes

- The engine loads only DXT1, DXT3, DXT5 and the formats 21, 22, 23, 25 and 26. It refuses files with a palette, although the header has a flag for them.
- When there is no `.tx` file, the engine takes the picture file itself, for example a TGA.

## Sources

- Date: no source
- [Storm engine, `texture.h`](https://github.com/storm-devs/storm-engine/blob/a68f43df197a50c5177f40209abc109f01f4b114/src/libs/renderer/src/texture.h)
- [Storm engine, `s_device.cpp`](https://github.com/storm-devs/storm-engine/blob/a68f43df197a50c5177f40209abc109f01f4b114/src/libs/renderer/src/s_device.cpp)
