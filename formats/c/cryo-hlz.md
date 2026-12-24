---
id: cryo-hlz
name: "Cryo HLZ"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["hlz"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Cryo Interactive"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Cryo HLZ

Packed pictures with 256 colours from games made with Cryo's Omni3D engine, among them Versailles 1685 (1996): menus, backgrounds of the built-in encyclopedia and fixed views.

## How to recognise it

There is no mark. The file starts with the palette, and the size of the picture is at offset 768.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays Versailles 1685 from its original files; its picture library has the decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`engines/cryomni3d/image/hlz.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cryomni3d/image/hlz.cpp) for the file and [`image/codecs/hlz.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/image/codecs/hlz.cpp) for the packing
- One search for another description or viewer found none.

## Samples

None recorded yet.

## Original software

Versailles 1685 (DOS, Windows, Macintosh and PlayStation, 1996).

## Related formats

- [Cryo Omni3D sprites (SPR)](../c/cryo-omni3d-spr.md): the sprites of the same engine

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 768 | palette: 256 × red, green, blue, 8 bits each |
| 768 | 2 | width |
| 770 | 2 | height |
| 772 | to the end | packed pixels, one byte each, rows from the top |

**Packing.** Control bits come from 32-bit numbers, highest bit first. A new number is read from the current place whenever the last one is used up; bytes and control numbers therefore lie mixed.

| Bits | What follows |
|---|---|
| 1 | one plain byte |
| 0, 0 and two more bits | the two bits are the count, high bit first; then a byte. The copy starts 256 − byte places back |
| 0, 1 | a 16-bit number. The low three bits are the count, the other 13 give the distance: 8192 − value. If the count is 0, the next byte is the count, and if that is 0 too, the picture ends |

In both cases count + 2 bytes are copied from the output, one at a time, so a copy may run into itself.

## Open questions and notes

None recorded yet.

## Sources

- <https://wiki.scummvm.org/index.php/Versailles_1685>
- [`engines/cryomni3d/image/hlz.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/cryomni3d/image/hlz.cpp)
- [`image/codecs/hlz.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/image/codecs/hlz.cpp)
