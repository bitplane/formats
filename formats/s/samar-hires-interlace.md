---
id: samar-hires-interlace
name: "SAMAR Hires Interlace"
also_known_as: []
kinds: ["raster"]
extensions: ["shc"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?2008"
date_basis: "estimate, with a sourced limit of <=2011"
registry_ids:
  just_solve: "SAMAR Hires Interlace"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["samarHiresInterlace"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# SAMAR Hires Interlace

SAMAR Hires Interlace is a graphics program for the Atari line of computers.

## How to recognise it

`.shc` files are exactly 17920 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL.

- [Discussion about it](https://atariage.com/forums/topic/138640-640-x-200-x-2-color-mode-discussion/?tab=comments#comment-1675241)

## Samples

- [dexvert samples: samarHiresInterlace](https://sembiance.com/fileFormatSamples/image/samarHiresInterlace/)

## Original software

Not found. archive.org was searched, titles and full text, without a result, and the list of a [collection of Atari 8-bit files](https://archive.org/details/atari-8bit-non-tosec-coll) has no file with this name.

## Related formats

None known.

## Technical specification

320x192, made of two pictures shown in turn. The two pictures, 7,680 bytes each, come first, then two lists of colours. Each picture changes its colour several times along every line. From [RECOIL's `recoil.fu`, line 18255](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18255).

## Open questions and notes

None recorded yet.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 1.2.0, 2011-12-16)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SAMAR_Hires_Interlace), CC0
- [recoil: `recoil.fu` line 18255](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18255)
