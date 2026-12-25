---
id: spritepad
name: "SpritePad"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spd"]
mime_types: []
platforms: ["Windows"]
developers: ["Subchrist Software"]
first_released: "<=2010"
date_basis: "sourced"
registry_ids:
  just_solve: "SpritePad"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["spritePad"]
opened_by: "open tool"
status: researched
needs: []
---

# SpritePad

The file format of SpritePad, a Windows program by Subchrist Software for drawing sprites for the Commodore 64. It has been in development since 2003.

## How to recognise it

Files of SpritePad 2 and later start with `53 50 44` (`SPD`) and a version number: 1 in SpritePad 2. Older files have no signature; their length is 3 more than a multiple of 64.

## Versions and variants

| Version | Header |
|---|---|
| no signature, SpritePad 1 | 3 bytes |
| 1, SpritePad 2 | 9 bytes |
| 3 | 16 bytes; adds tiles made of sprites |
| 5 | 20 bytes |

The first two are from RECOIL and Spritemate, the others from the source of Oscar64, which doesn't read versions 2 and 4.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | reads the files of SpritePad 1 and 2; no writing |
| Spritemate | reads and writes the files of SpritePad 1 and 2 |
| Oscar64 | a C compiler for the Commodore 64: takes sprites and tiles from versions 1, 3 and 5 into a program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [SpritePad](https://web.archive.org/web/20210122003513/http://www.subchristsoftware.com/spritepadfree/index.htm) (archived)

## Documentation

The maker's own description wasn't found.

- [Spritemate: `Load.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/Load.ts): reader for SpritePad 1 and 2
- [Spritemate: `Save.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/Save.ts): writer, with a list of the fields in a comment
- [Oscar64: `Preprocessor.cpp`](https://github.com/drmortalwombat/oscar64/blob/767a77260391f95292ef5177f6835602edf841fb/oscar64/Preprocessor.cpp): `ReadSpritePad`, with a table of three versions side by side
- [RECOIL: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu): `DecodeSpd`

## Samples

- [dexvert samples: spritePad](https://sembiance.com/fileFormatSamples/image/spritePad/)

## Original software

- [SpritePad C64 Pro](https://subchristsoftware.itch.io/spritepad-c64-pro): the present version; sold for Windows

## Related formats

- [Shoot 'Em Up Construction Kit](../s/shoot-em-up-construction-kit.md): another file of C64 sprites

## Technical specification

Numbers of 2 bytes have the low byte first.

| Field | SpritePad 1 | Version 1 | Version 3 | Version 5 |
|---|---|---|---|---|
| flags | | | 4 | 4 |
| number of sprites | length of the file divided by 64 | 4, 1 byte, less 1 | 5, 2 bytes | 5, 2 bytes |
| number of tiles | | | 7, 2 bytes | 7, 2 bytes |
| number of sprite animations | | 5, 1 byte, less 1 | 9, 1 byte | 9, 1 byte |
| number of tile animations | | | 10, 1 byte | 10, 1 byte |
| width and height of a tile in sprites | | | 11 and 12 | 11 and 12 |
| background and two shared colours | 0, 1, 2 | 6, 7, 8 | 13, 14, 15 | 13, 14, 15 |
| distance of overlays, for sprites and for tiles | | | | 16 and 18, 2 bytes each |
| first sprite | 3 | 9 | 16 | 20 |

Each sprite takes 64 bytes. The first 63 are its pixels: 21 rows of 3 bytes from top to bottom, the highest bit on the left. The last byte has:

| Bits | Meaning |
|---|---|
| 0–3 | the sprite's own colour |
| 4 | the next sprite is laid over this one |
| 7 | the pixels have 2 bits: 12 across, each twice as wide |

With 1 bit, 0 is the background and 1 the sprite's own colour. With 2 bits, 0 is the background, 1 the first shared colour, 2 the sprite's own colour and 3 the second shared colour.

After the sprites, versions 3 and 5 have the tiles: a number of 2 bytes for each sprite of each tile. The data on animations comes at the end. Spritemate writes `00 00 01 00` there for a file with no animation; the meaning of the bytes isn't given.

## Open questions and notes

- RECOIL doesn't use the overlay bit, and shows such sprites side by side.
- The number of animations is less 1 in version 1, by the comments in Oscar64. For versions 3 and 5 no such comment stands there.

## Sources

- Date: <https://csdb.dk/release/?id=95343>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SpritePad), CC0
- [dexvert: `src/format/image/spritePad.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/spritePad.js)
- [recoil: `recoil.fu` line 11491](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11491)
- <https://subchristsoftware.itch.io/spritepad-c64-pro>
- [Spritemate: `Load.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/Load.ts)
- [Spritemate: `Save.ts`](https://github.com/Esshahn/spritemate/blob/e70a29d32a2040cc217193dfafc7f11418fc9cf4/src/js/Save.ts)
- [Oscar64: `Preprocessor.cpp`](https://github.com/drmortalwombat/oscar64/blob/767a77260391f95292ef5177f6835602edf841fb/oscar64/Preprocessor.cpp)
