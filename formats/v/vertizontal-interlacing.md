---
id: vertizontal-interlacing
name: "VertiZontal Interlacing"
also_known_as: ["VZI"]
kinds: ["raster"]
extensions: ["vzi"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~2000"
date_basis: "estimate, with a sourced limit of <=2013"
registry_ids:
  just_solve: "VertiZontal Interlacing"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vzi"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# VertiZontal Interlacing

VertiZontal Interlacing is a graphics format for the Atari line of computers. Little is known about it.

## How to recognise it

There is no signature. Files are 16,000 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the picture; its forerunner FAIL could read it from version 2.0.1 (April 2013) on |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: vzi](https://sembiance.com/fileFormatSamples/image/vzi/)

## Original software

None recorded yet.

## Related formats

- [Rocky Interlace Picture](../r/rocky-interlace-picture.md) and [Taquart Interlace Picture](../t/taquart-interlace-picture.md): other Atari formats that blend two pictures

## Technical specification

From RECOIL's decoder.

- The file is two pictures of 8,000 bytes, one after the other. Each has 200 lines of 40 bytes in the Atari's graphics mode 9, with 16 shades of grey.
- The computer shows them in turn, the second one moved a little to the side. The eye blends them to 160 × 200 pixels and 31 shades.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VertiZontal_Interlacing), CC0
- [recoil: `recoil.fu` line 18110](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18110)
- [RECOIL news](https://recoil.sourceforge.net/news.html)
