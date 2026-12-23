---
id: fli-profi
name: "FLI Profi"
also_known_as: []
kinds: ["raster"]
extensions: ["fpr"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "FLI Profi"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fpr"]
opened_by: "open tool"
status: researched
needs: []
---

# FLI Profi

FLI Profi is a paint program for the Commodore 64. It uses [Flexible Line Interpretation](../f/flexible-line-interpretation.md), a trick that allows more colours close together.

## How to recognise it

Extension `.fpr`; dexvert also lists `.flp`. Files are exactly 18,370 bytes and have no signature.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: fpr](https://sembiance.com/fileFormatSamples/image/fpr/)

## Original software

- [FLI Profi 1.0](https://csdb.dk/release/?id=12671), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md)

## Technical specification

From RECOIL: 320 by 200 pixels in pairs. Eight sets of screen colours start at offset 2,178 and the bitmap at offset 10,370. In the first 24 columns the colours cannot be changed, so RECOIL uses a fixed colour there.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FLI_Profi>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FLI_Profi), CC0
- [recoil: `recoil.fu` line 11696](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11696)
- [dexvert: `src/format/image/fpr.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fpr.js)
