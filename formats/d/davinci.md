---
id: davinci
name: "DaVinci"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: ["NEC PC-88"]
developers: []
first_released: "?1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DaVinci"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["daVinci"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# DaVinci

DaVinci is a full-screen picture format for the NEC PC-88 computer: 640 by 200 pixels in 8 colours, packed. Nothing was found about the program it is named after.

## How to recognise it

Extension `.img`, shared with many other formats. No signature. RECOIL requires the file length to be a multiple of 256 bytes and the packed data to end within the last 256.

## Versions and variants

No versions are known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only, since version 5.1.0 (2020) |
| abydosconvert | decodes the picture; dexvert's notes say it also accepts unrelated `.img` files and turns them into rubbish |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: daVinci](https://sembiance.com/fileFormatSamples/image/daVinci/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 200 rows of 80 groups, each group being 8 pixels held as three bytes, one per colour plane: blue, red, green. The highest bit is the left pixel. The groups are run-length packed, row by row, across the whole picture:

- a count byte below 128 means that many groups follow as they are, with nothing added
- a count byte of 128 or more means the next group is repeated (count minus 128) times

The rest of the last 256 bytes is ignored. Pixels are twice as tall as they are wide.

## Open questions and notes

Searched the web in English and Japanese for the program; nothing found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DaVinci), CC0
- [recoil: `recoil.fu` line 9341](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9341)
- [RECOIL: `recoil.fu` line 1201](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1201) (`DaVinciStream`) and [RECOIL: `recoil.fu` line 1180](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1180) (`PgcStream`)
- [RECOIL release news](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml)
- [dexvert: `src/format/image/daVinci.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/daVinci.js)
