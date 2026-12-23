---
id: ged
name: "GED"
also_known_as: []
kinds: ["raster"]
extensions: ["ged"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GED"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ged"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# GED

GED is a picture format of the Atari 8-bit computers. Where it comes from is not known. Pictures are 160 by 200 pixels.

## How to recognise it

Extension `.ged`. Files are 11,302 bytes long and begin with `FF FF 30 53 4F 7F`.

Names other tools give it: `Atari GED bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture, with the sprites; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: ged](https://sembiance.com/fileFormatSamples/image/ged/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: the file is an Atari memory dump. It holds the bitmap, colours, and the shape, size and position of the sprites, which add colours to the picture. The sprites' settings start at offset 3,286.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GED), CC0
- [recoil: `recoil.fu` line 20098](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20098)
