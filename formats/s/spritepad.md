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

Files of SpritePad 2 start with `53 50 44 01` (`SPD`). Older files have no signature.

## Versions and variants

| Version | Header |
|---|---|
| SpritePad 1 | 3 bytes |
| SpritePad 2 | 9 bytes, with a signature |

From RECOIL. The files of later versions were not looked at.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | reads both versions; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [SpritePad](https://web.archive.org/web/20210122003513/http://www.subchristsoftware.com/spritepadfree/index.htm) (archived)

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [dexvert samples: spritePad](https://sembiance.com/fileFormatSamples/image/spritePad/)

## Original software

- [SpritePad C64 Pro](https://subchristsoftware.itch.io/spritepad-c64-pro): the present version; sold for Windows

## Related formats

- [Shoot 'Em Up Construction Kit](../s/shoot-em-up-construction-kit.md): another file of C64 sprites

## Technical specification

In version 2, the number of sprites minus one is at 4 and three colours are at 6. Version 1 starts with the three colours. Each sprite then takes 64 bytes: 63 for 24x21 pixels and one for its own colour. The top bit of that last byte is set for sprites with four colours, which have half as many pixels across. From [RECOIL's `recoil.fu`, line 11491](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11491).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=95343>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SpritePad), CC0
- [dexvert: `src/format/image/spritePad.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/spritePad.js)
- [recoil: `recoil.fu` line 11491](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11491)
- <https://subchristsoftware.itch.io/spritepad-c64-pro>
