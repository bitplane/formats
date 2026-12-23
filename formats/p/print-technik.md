---
id: print-technik
name: "Print-Technik"
also_known_as: []
kinds: ["raster"]
extensions: ["hir", "pir"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "~1992"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: "Print-Technik"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hir"]
opened_by: "open tool"
status: researched
needs: []
---

# Print-Technik

Print-Technik was a company that produced scanner and digitizer hardware and software for the Atari line of computers.

## How to recognise it

`.pir` files begin with `0x0F0F0001`.

Names other tools give it: `Print-Technik/PRO89xx Raw data bitmap`.

## Versions and variants

Only version 1 is known.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads |
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki copy at temlib.org: Print-Technik Raw Data file format](https://temlib.org/AtariForumWiki/index.php/Print-Technik_Raw_Data_file_format)

## Samples

- [dexvert samples: hir](https://sembiance.com/fileFormatSamples/image/hir/)

## Original software

- Print-Technik Professional Digitizer, for the Atari; writes the format

## Related formats

None known.

## Technical specification

High byte first. A 10-byte header holds the signature, a version, the width, the height and a number that is always 1. The pixels follow, one byte each, from 0 (black) to 127 (white), not compressed.

## Open questions and notes

- The ArchiveTeam wiki gives the extension as `.pir`. RECOIL, TrID, dexvert and the Atari Forum Wiki all say `.hir`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Atari_Falcon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Print-Technik), CC0
- [dexvert: `src/format/image/hir.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hir.js)
- [recoil: `recoil.fu` line 14567](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14567)
- <https://temlib.org/AtariForumWiki/index.php/Print-Technik_Raw_Data_file_format>
