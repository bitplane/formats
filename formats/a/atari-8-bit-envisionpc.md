---
id: atari-8-bit-envisionpc
name: "Atari 8-bit EnvisionPC"
also_known_as: ["EnvisionPC map"]
kinds: ["raster"]
extensions: ["map"]
mime_types: []
platforms: ["Atari 8-bit", "Windows", "DOS", "Linux"]
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari 8-bit EnvisionPC

Maps made of character tiles for Atari 8-bit games, from EnvisionPC, an editor for PCs modelled on the Atari program Envision.

## How to recognise it

There is no signature. The extension is `.map`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: character map with tiles after the font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EnvisionPC 0.5](https://ftp.pigwa.net/stuff/collections/holmes%20cd/Holmes%202/PC%20Atari%20Programming%20Utils/EnvisionPC%20V0.5/index.html), what the program does
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeEnvision`

## Samples

None recorded yet.

## Original software

- [EnvisionPC 0.5](https://ftp.pigwa.net/stuff/collections/holmes%20cd/Holmes%202/PC%20Atari%20Programming%20Utils/EnvisionPC%20V0.5/index.html), for Windows, DOS and Linux, with source; it edits these maps

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | screen mode of the Atari, 2 to 7 |
| 1 | 1 | columns, less one |
| 2 | 1 | rows, less one |
| 3 | 5 | colours |
| 8 | | the map, one character per byte, row by row |

The mode is in the lower 7 bits of the first byte. After the map come 256 bytes that RECOIL skips, 204 bytes with the number of the font for each row, and 3 bytes, the last of which is the number of fonts. Each font has its number (1 byte), 8 bytes that are skipped, and 1,024 bytes of letters.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 18900](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18900)
- [EnvisionPC 0.5](https://ftp.pigwa.net/stuff/collections/holmes%20cd/Holmes%202/PC%20Atari%20Programming%20Utils/EnvisionPC%20V0.5/index.html)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeEnvision`
