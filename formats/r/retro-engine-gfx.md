---
id: retro-engine-gfx
name: "Retro Engine GFX"
also_known_as: ["RSDK GFX"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gfx"]
mime_types: []
platforms: ["Dreamcast"]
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

# Retro Engine GFX

Picture format of the early versions of the Retro Engine, the program behind the game Retro-Sonic and the later remakes of Sonic the Hedgehog games. It holds one sheet of pictures with up to 256 colours.

## How to recognise it

There is no signature. The files are called `.gfx`.

## Versions and variants

| Version | What differs |
|---|---|
| Dreamcast demo, 2006 | one extra byte, 0, before the width; the count of a run is stored plus 1 |
| other versions | as described below |

## What opens it

| Program | What it does |
|---|---|
| [RSDK-Reverse](https://github.com/Rubberduckycooly/RSDK-Reverse) (open source) | library that reads and writes the files |
| [Rebuilt engine, version 3](https://github.com/RSDKModding/RSDKv3-Decompilation) (open source) | reads the files for the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gfx.cs of version 1](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv1/Gfx.cs) and [of version 3](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv3/Gfx.cs), in RSDK-Reverse
- [Sprite.cpp](https://github.com/RSDKModding/RSDKv3-Decompilation/blob/c547a9862b9bea1f39acddd71627125a6f01ecbd/RSDKv3/Sprite.cpp), function `LoadGFXFile` of the rebuilt engine

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Retro Engine animation](../r/retro-engine-animation.md): says which parts of a sheet are frames

## Technical specification

Both readers agree.

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | width, high byte first |
| 2 | 2 | height, high byte first |
| 4 | 765 | 255 colours: red, green and blue, 1 byte each |
| 769 | | pixels, 1 byte each, from the top left, packed |

Packing: every byte except `FF` is one pixel. `FF`, a colour number and a count mean that colour as many times as the count says. `FF FF` ends the file. So colour 255 can't be used, and the list has only 255 colours.

## Open questions and notes

- Version 3 of the engine reads past the colours in the file and doesn't use them.

## Sources

- [Gfx.cs of version 1](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv1/Gfx.cs)
- [of version 3](https://github.com/Rubberduckycooly/RSDK-Reverse/blob/1afa5a725d6c055bbd824247eb47423067558d6c/RSDKv3/Gfx.cs)
- [Sprite.cpp](https://github.com/RSDKModding/RSDKv3-Decompilation/blob/c547a9862b9bea1f39acddd71627125a6f01ecbd/RSDKv3/Sprite.cpp)
