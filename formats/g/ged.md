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
status: draft
needs: ["date", "versions", "specification"]
---

# GED

GED is a graphics format for the Atari with an unknown origin.
The images have a resolution 160x200. (source: <https://recoil.sourceforge.net/formats.html#Atari-8-bit)>
The file name extension is `ged` and the file size is 11302.

## How to recognise it

Such graphic images start with byte sequence `0xFF 0xFF 0SO 0x7F`.

Names other tools give it: `Atari GED bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 11,302 bytes, with sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

None found yet.

## Samples

- [dexvert samples: ged](https://sembiance.com/fileFormatSamples/image/ged/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GED), CC0
- [recoil: `recoil.fu` line 20098](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20098)
