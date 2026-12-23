---
id: eci-graphic-editor
name: "ECI Graphic Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["eci", "ecp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "ECI Graphic Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eci"]
opened_by: "open tool"
status: researched
needs: []
---

# ECI Graphic Editor

ECI Graphic Editor is a graphics program for the Commodore 64. Its pictures show two high-resolution frames in turn, so that their colours mix.

## How to recognise it

Extension `.eci` or `.ecp`. There is no signature; plain files are 32,770 bytes.

Names other tools give it: `ECI Graphic Editor`.

## Versions and variants

| Extension | Difference | Source |
|---|---|---|
| `.eci` | plain, 32,770 bytes | RECOIL |
| `.ecp` | packed | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed, two blended frames; read only |
| view64 | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: eci](https://sembiance.com/fileFormatSamples/image/eci/)

## Original software

- [ECI Graphic Editor 1.0](https://csdb.dk/release/?id=19813), Commodore 64; writes the format (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a 2-byte load address, then two frames of 16,384 bytes. Each has a bitmap of 8,000 bytes and, 8,192 bytes from its start, colours that change on every line of a character ("FLI"). The first three columns are not shown. Packed files have an escape byte at offset 2; in the data it is followed by a count and a value.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ECI_Graphic_Editor>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ECI_Graphic_Editor), CC0
- [dexvert: `src/format/image/eci.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/eci.js)
- [recoil: `recoil.fu` line 11159](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11159)
