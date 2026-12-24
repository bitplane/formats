---
id: quake-sprite
name: "Quake sprite (SPR / SP2)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr", "spr32"]
mime_types: []
platforms: []
developers: ["id Software"]
first_released: "1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["idSoftwareSprite"]
opened_by: "open tool"
status: researched
needs: []
---

# Quake sprite (SPR / SP2)

Flat pictures that stand in for objects such as explosions and fire in the Quake games. `.spr` files are from Quake (1996) and also from Half-Life. `.sp2` files are from Quake II.

## How to recognise it

| Extension | Begins with |
|---|---|
| `.spr` | `IDSP` |
| `.sp2` | `IDS2` |

Names other tools give it: `ID Software Sprite format`.

## Versions and variants

| Version | Game | What changed | Source |
|---|---|---|---|
| 1 | Quake | Pictures inside, with the game's palette | [id Software](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/spritegn.h) |
| 2, `IDSP` | Half-Life | Ways to be see-through | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/quake.c) |
| 2, `IDS2` | Quake II | Only names of PCX files | [id Software](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h) |
| 32, `IDSP` | not found | 32-bit colour; extension `.spr32` | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/quake.c) |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes `.spr` files, but only the first picture of each group |
| Game Extractor | used by dexvert to convert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Quake Specs 3.4, section 6](https://www.gamers.org/dEngine/quake/spec/quake-spec34/qkspec_6.htm): sprites of the first game
- [`spritegn.h`](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/spritegn.h), id Software: the game's own source
- [`qfiles.h`](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h), id Software: `.sp2`

## Samples

- [dexvert samples: idSoftwareSprite](https://sembiance.com/fileFormatSamples/image/idSoftwareSprite/)

## Original software

None recorded yet.

## Related formats

- [PCX](../p/pcx.md): the pictures that `.sp2` files name
- [Quake 2D graphic](../q/quake-2d-graphic.md), [Quake 2 texture](../q/quake-2-texture.md)

## Technical specification

Numbers are little-endian. A `.spr` file of version 1 has a header of 36 bytes: signature, version, the way it turns towards the player, a radius, the largest width and height, the number of pictures, and two more values.

These are 4 bytes each. In version 2 of `IDSP`, 4 bytes for the way to be see-through stand after the third number, and the palette follows the header: the number of colours (2 bytes) and 3 bytes for each. In version 32 a pixel has 4 bytes.

In front of each picture stand 4 bytes: 0 if it is a single one. Each picture has an offset for x and y, its width and height, 4 bytes each, and one byte per pixel. The value 255 is see-through. If the 4 bytes in front aren't 0, a group follows: the number of its pictures (4 bytes), a time for each (4 bytes, floating point), and then the pictures without anything in front.

A `.sp2` file has the signature, the version 2, the number of pictures, and for each its size, its centre and the name of a PCX file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_(video_game)>
- [wuimg: `src/lib/quake.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/quake.c)
- [dexvert: `src/format/image/idSoftwareSprite.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/idSoftwareSprite.js)
- <https://www.gamers.org/dEngine/quake/spec/quake-spec34/qkspec_6.htm>
- <https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/spritegn.h>
- <https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h>
