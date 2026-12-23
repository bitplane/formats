---
id: sinbad-slideshow
name: "Sinbad Slideshow"
also_known_as: []
kinds: ["raster"]
extensions: ["ssb"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "?1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Sinbad Slideshow"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ssb"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Sinbad Slideshow

Sinbad Slideshow is a graphics program for the Atari ST.

## How to recognise it

Files are exactly 32768 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [dexvert samples: ssb](https://sembiance.com/fileFormatSamples/image/ssb/)

## Original software

None recorded yet.

## Related formats

- [DEGAS](../d/degas-image.md): the same screen layout with a header

## Technical specification

A plain Atari ST screen of 320x200 pixels in 16 colours, 32,000 bytes. The palette of 16 colours follows at 32,000. The use of the last 736 bytes is not known. From [RECOIL's `recoil.fu`, line 12997](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12997).

## Open questions and notes

- The program is not in the Atari Forum wiki's list of picture formats.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sinbad_Slideshow), CC0
- [recoil: `recoil.fu` line 12997](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12997)
- <https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats>
