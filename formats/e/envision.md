---
id: envision
name: "Envision"
also_known_as: []
kinds: ["raster"]
extensions: ["map"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Envision"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["envision"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Envision

Envision is a graphics program for the Atari 8-bit computers. Its `.map` files hold large pictures made of characters, together with the fonts.

## How to recognise it

Extension `.map`. There is no signature.

## Versions and variants

RECOIL also reads a kind from a PC version of the program, with 2-byte sizes.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: Atari and PC files, with their fonts; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Envision Website](http://www.user.dccnet.com/dschebek/envision.htm) (did not answer)

## Samples

- [dexvert samples: envision](https://sembiance.com/fileFormatSamples/image/envision/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: the first byte gives the screen mode, the next two the width and height in characters, less one. The characters start at offset 8. Colours follow, then one or more fonts of 1,024 bytes, each with a number.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Envision>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Envision), CC0
- [recoil: `recoil.fu` line 18881](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18881)
