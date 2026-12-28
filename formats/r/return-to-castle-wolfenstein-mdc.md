---
id: return-to-castle-wolfenstein-mdc
name: "Return to Castle Wolfenstein MDC"
also_known_as: ["IDPC", "compressed MD3"]
kinds: ["3D model or scene", "animation"]
extensions: ["mdc"]
mime_types: []
platforms: ["Windows"]
developers: ["id Software"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "developer"]
---

# Return to Castle Wolfenstein MDC

MDC is a smaller form of MD3 for models with many frames. Only some frames hold full positions. The others store small steps away from one of those.

## How to recognise it

The file starts with the letters `IDPC` and the 32-bit number 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library |
| Return to Castle Wolfenstein | the source code of the game is open |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game source: structures of the file, qfiles.h](https://github.com/id-Software/RTCW-MP/blob/937b209a3c14857bea09a692545c59ac1a241275/src/qcommon/qfiles.h)
- [Game source: how the steps are unpacked, tr_local.h](https://github.com/id-Software/RTCW-MP/blob/937b209a3c14857bea09a692545c59ac1a241275/src/renderer/tr_local.h)
- [Assimp: reader, MDCLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MDC/MDCLoader.cpp)

## Samples

None recorded yet.

## Original software

- [Return to Castle Wolfenstein, demo](https://archive.org/details/WolfSPDemo) (Gray Matter Interactive, published by Activision, 2001, Windows)
- [Return to Castle Wolfenstein](https://archive.org/details/ReturnToCastleWolfensteinUSAEurope) (2001, Windows): Collector's Edition
- [Return to Castle Wolfenstein, Platinum Edition](https://archive.org/details/return-to-castle-wolfenstein-platinum-edition) (2003, Windows)
- [Source of the single-player game](https://github.com/id-Software/RTCW-SP/tree/70951bc71b730efe6bcb07db7ae76ef0c4ae7c14) (id Software)

## Related formats

- [Quake III MD3](../q/quake-3-md3.md): the format it comes from

## Technical specification

All numbers are little-endian and have 32 bits unless noted.

**Header:** letters, version, name (64 bytes), flags, the numbers of frames, tags, surfaces and skins, and then the places of the frames, the names of the tags, the tags, the surfaces and the end of the file.

**Frames** are as in MD3. The names of the tags (64 bytes each) are stored once. A tag then has 12 bytes for each frame: three signed 16-bit numbers for the position and three for angles. An angle is the number × 360 / 32700 degrees.

**Surface header:** letters, name (64 bytes), flags, number of small frames, number of full frames, numbers of shaders, points and triangles. Then places, counted from the start of the surface: triangles, shaders, texture coordinates, full points, small points, two lists of frames, and the end.

- Triangles, shaders, texture coordinates and full points are as in MD3.
- **Small points** have 4 bytes: steps in x, y and z, then the number of a normal in a table. A step is (byte − 127) × a fixed scale, and is added to the point of the full frame.
- **Two lists of 16-bit numbers** have an entry for each frame of the model. The first names the full frame to use. The second names the small frame, or is −1 if the frame is a full one.

## Open questions and notes

- The readers don't agree about the scale of a step. The game uses 0.05. Assimp uses 4/64, which is 0.0625. The game's value should be the right one.
- The code of the game says that version 1 had another layout for tags.
- The remarks in the code are signed Ridah. The page of the format has no maker's name beyond that.

## Sources

- Date: <https://en.wikipedia.org/wiki/Return_to_Castle_Wolfenstein>
- [Game source: structures of the file, qfiles.h](https://github.com/id-Software/RTCW-MP/blob/937b209a3c14857bea09a692545c59ac1a241275/src/qcommon/qfiles.h)
- [Game source: how the steps are unpacked, tr_local.h](https://github.com/id-Software/RTCW-MP/blob/937b209a3c14857bea09a692545c59ac1a241275/src/renderer/tr_local.h)
- [Assimp: reader, MDCLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MDC/MDCLoader.cpp)
