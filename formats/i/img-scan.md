---
id: img-scan
name: "IMG Scan"
also_known_as: []
kinds: ["raster"]
extensions: ["rwl", "raw", "rwh"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Seymour-Radix"]
first_released: "<=1987"
date_basis: "sourced limit: the manual of 1987"
registry_ids:
  just_solve: "IMG Scan"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imgScan"]
opened_by: "open tool"
status: researched
needs: []
---

# IMG Scan

IMG Scan is a graphics program for the Atari line of computers.

## How to recognise it

`.rwl` files are 64000 bytes long.

`.raw` files are 128000 bytes long.

`.rwh` files are 256000 bytes long.

## Versions and variants

| Extension | Picture | Size | Source |
|---|---|---|---|
| `.rwl` | 320 by 200 | 64,000 bytes | AtariForumWiki, RECOIL |
| `.raw` | 640 by 200 | 128,000 bytes | RECOIL |
| `.rwh` | 640 by 400 | 256,000 bytes | AtariForumWiki, RECOIL |

From version 1.84 on, the program writes 128,000 bytes for every size (AtariForumWiki).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: IMG Scan](https://temlib.org/AtariForumWiki/index.php/IMG_Scan_file_format)
- [IMG Scan, manual](https://archive.org/details/IMG_Scan_Manual_1987), 1987; not read for this page

## Samples

- [dexvert samples: imgScan](https://sembiance.com/fileFormatSamples/image/imgScan/)

## Original software

- [IMG Scan 1.86](https://archive.org/details/Img_Scan_v1.86), Atari ST, disk image
- [IMG Scan](https://archive.org/details/Img_Scan), Atari ST, 1987, disk image

Neither was opened for this page.

## Related formats

None recorded yet.

## Technical specification

No header. One byte per pixel, where 0 is white and 255 is black (AtariForumWiki).

## Open questions and notes

None recorded yet.

## Sources

- Date, maker, platform: [the manual at archive.org](https://archive.org/details/IMG_Scan_Manual_1987)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IMG_Scan), CC0
- [dexvert: `src/format/image/imgScan.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/imgScan.js)
- [recoil: `recoil.fu` line 14587](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14587)
- [AtariForumWiki: IMG Scan](https://temlib.org/AtariForumWiki/index.php/IMG_Scan_file_format)
