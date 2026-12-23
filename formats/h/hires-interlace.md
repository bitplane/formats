---
id: hires-interlace
name: "Hires Interlace"
also_known_as: []
kinds: ["raster"]
extensions: ["hlf"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Hires Interlace"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hlf"]
opened_by: "open tool"
status: researched
needs: []
---

# Hires Interlace

Hires Interlace is a graphics program for the Commodore 64.

## How to recognise it

Extension `.hlf`. Files begin with `00 20`, the load address, and are 24,578 bytes long (RECOIL).

## Versions and variants

RECOIL also reads two similar files with other sizes, `.hle` and `.vhi`.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: hlf](https://sembiance.com/fileFormatSamples/image/hlf/)

## Original software

- [Highres Interlace 1.0](https://csdb.dk/release/?id=84444), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: two pictures of 320 by 200 pixels that are shown in turn. The first picture's pixels start at offset 2 and its colours at offset 10,242. The second one's are at 16,386 and 9,218.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Hires_Interlace>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hires_Interlace), CC0
- [recoil: `recoil.fu` line 11039](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11039)
