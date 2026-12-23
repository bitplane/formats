---
id: drazlace
name: "Drazlace"
also_known_as: []
kinds: ["raster"]
extensions: ["drl", "dlp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Drazlace"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drazlace"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Drazlace

Drazlace is a graphics program for the Commodore 64.

## How to recognise it

`.drl` files begin with `0x00 XDRAZLACE!`

Names other tools give it: `Drazlace bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: header DRAZLACE! 1.0 when packed, two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [Drazlace v1.0](https://csdb.dk/release/?id=48353)

## Samples

- [dexvert samples: drazlace](https://sembiance.com/fileFormatSamples/image/drazlace/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=48353>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Drazlace), CC0
- [dexvert: `src/format/image/drazlace.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drazlace.js)
- [recoil: `recoil.fu` line 11085](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11085)
