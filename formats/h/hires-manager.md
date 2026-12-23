---
id: hires-manager
name: "Hires Manager"
also_known_as: []
kinds: ["raster"]
extensions: ["him"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "?1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Hires Manager"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["him"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Hires Manager

Hires Manager is a graphics program for the Commodore 64.

## How to recognise it

`.him` files begin with `0x0040`.

## Versions and variants

Files can be plain (16,385 bytes, with `FF` at offset 3) or packed (`F2 7F` at offset 4).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| view64 | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: him](https://sembiance.com/fileFormatSamples/image/him/)

## Original software

- [Hires Manager 1.0](https://csdb.dk/release/?id=73020), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a load address, then the pixels and colours in the plain kind. The packed kind has its end address at offset 2 and is unpacked from the last byte to the first. The picture has 192 lines.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hires_Manager), CC0
- [dexvert: `src/format/image/him.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/him.js)
- [recoil: `recoil.fu` line 11143](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11143)
