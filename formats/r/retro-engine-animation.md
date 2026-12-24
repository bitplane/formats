---
id: retro-engine-animation
name: "Retro Engine animation"
also_known_as: ["RSDK animation", "Taxman's Retro Engine Sprite info"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["bin"]
mime_types: []
platforms: []
developers: ["Christian Whitehead"]
first_released: "<=2006"
date_basis: "sourced limit: the oldest program known to use it is the Retro-Sonic demo of 2006 for the Dreamcast, [README of RSDK-Reverse](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/README.md)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "date"]
---

# Retro Engine animation

Animation files of the Retro Engine, used in the remakes of Sonic CD (2011) and Sonic the Hedgehog 1 and 2 (2013) and in Sonic Mania. A file names one or more sheets of pictures and says which part of them is shown when. It has no pixels of its own.

## How to recognise it

Files of version 5 start with `SPR` and a zero byte. Older versions have no signature.

## Versions and variants

| Version | Used in | Kind of file |
|---|---|---|
| 1 | Retro-Sonic, 2006 and 2007 | no names; hit box in each frame |
| 2 | Sonic Nexus, 2008 | four sheets; hit boxes in a list of their own |
| 3 and 4 | Sonic CD, 2011; Sonic 1 and 2, 2013 | names, any number of sheets. Both versions have the same layout |
| 5 | Sonic Mania | signature, larger numbers, named hit boxes |

## What opens it

| Program | What it does |
|---|---|
| [RSDK-Reverse](https://github.com/Rubberduckycooly/RSDK-Reverse) (open source) | library that reads and writes all versions |
| [Rebuilt engine, version 5](https://github.com/RSDKModding/RSDKv5-Decompilation) (open source) | reads the files for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- RSDK-Reverse: [version 1](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv1/Animation.cs), [version 2](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv2/Animation.cs), [version 3](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv3/Animation.cs), [version 4](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv4/Animation.cs), [version 5](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv5/Animation.cs)
- Rebuilt engines: [version 2](https://github.com/RSDKModding/RSDKv2-Decompilation/blob/cc411106137dca8d3936c709d6a1875aa788fd9c/RSDKv2/Animation.cpp), [version 3](https://github.com/RSDKModding/RSDKv3-Decompilation/blob/c547a9862b9bea1f39acddd71627125a6f01ecbd/RSDKv3/Animation.cpp), [version 4](https://github.com/RSDKModding/RSDKv4-Decompilation/blob/31eb802fc9ae9d23700e240a7ab6963be2f0c737/RSDKv4/Animation.cpp), [version 5](https://github.com/RSDKModding/RSDKv5-Decompilation/blob/719a8f6111637ecff02eff102a92685a6c663eef/RSDKv5/RSDK/Graphics/Animation.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Retro Engine GFX](../r/retro-engine-gfx.md): a picture format for the sheets
- [GIF](../g/gif.md): the other common format for the sheets

## Technical specification

RSDK-Reverse and the rebuilt engines agree on versions 2 to 5. For version 1 only RSDK-Reverse was found. Numbers of 2 and 4 bytes are little-endian. A text is its length (1 byte) and the letters.

### Version 5

| Content | Size |
|---|---|
| `SPR` and a zero byte | 4 |
| number of all frames | 4 |
| number of sheets, then their file names as texts | 1, then texts |
| number of hit boxes, then their names as texts | 1, then texts |
| number of animations | 2 |

Each animation has its name (text), the number of frames (2 bytes), the speed (2 bytes), the frame at which it starts again (1 byte) and the way it turns (1 byte: 0 not at all, 1 freely, 2 in steps of 45°, 3 of 90°, 4 of 180°, 5 with extra frames). Then its frames:

| Content | Size |
|---|---|
| number of the sheet | 1 |
| time | 2 |
| letter that the frame stands for | 2 |
| x, y, width, height in the sheet | 2 each |
| place of the top left corner, seen from the object's position: x, y | 2 each, signed |
| for each named hit box: left, top, right, bottom | 2 each, signed |

### Versions 3 and 4

All numbers have 1 byte. The file starts with the number of sheets and their names, then the number of animations. An animation has its name, the number of frames, the speed, the frame at which it starts again and the way it turns. A frame has the sheet, the number of its hit box set, x, y, width and height, and the place of the corner (x and y, signed). At the end stands the number of hit box sets. Each set has 8 boxes of left, top, right and bottom (signed).

### Version 2

Five bytes that the engine doesn't use, then always four names of sheets, which can be empty. Then the number of animations, and all as in version 3, but without the names and the way of turning.

### Version 1

An unknown byte, a byte for the figure (Sonic, Tails or Knuckles), the number of animations and three names of sheets (two in the Dreamcast version). An animation has the number of frames, the speed and the frame at which it starts again. A frame has x, y, width, height, the sheet, one hit box (4 bytes) and the place of the corner, x and y, with the sign turned round.

## Open questions and notes

None recorded yet.

## Sources

- [version 1](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv1/Animation.cs)
- [version 2](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv2/Animation.cs)
- [version 3](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv3/Animation.cs)
- [version 4](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv4/Animation.cs)
- [version 5](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv5/Animation.cs)
- [version 2](https://github.com/RSDKModding/RSDKv2-Decompilation/blob/cc411106137dca8d3936c709d6a1875aa788fd9c/RSDKv2/Animation.cpp)
- [version 3](https://github.com/RSDKModding/RSDKv3-Decompilation/blob/c547a9862b9bea1f39acddd71627125a6f01ecbd/RSDKv3/Animation.cpp)
- [version 4](https://github.com/RSDKModding/RSDKv4-Decompilation/blob/31eb802fc9ae9d23700e240a7ab6963be2f0c737/RSDKv4/Animation.cpp)
- [version 5](https://github.com/RSDKModding/RSDKv5-Decompilation/blob/719a8f6111637ecff02eff102a92685a6c663eef/RSDKv5/RSDK/Graphics/Animation.cpp)
