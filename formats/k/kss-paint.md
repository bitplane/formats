---
id: kss-paint
name: "KSS-Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["kss"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["KSS"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "KSS-Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kssPaint"]
opened_by: "open tool"
status: researched
needs: []
---

# KSS-Paint

The picture file of KSS-Paint, a drawing program from 1985 for the Atari 8-bit computers.

## How to recognise it

By the extension and the exact size of 6,404 bytes. There is no signature.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one fixed size of 6,404 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No document was found. The layout comes from [RECOIL's source](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16868).

## Samples

- [dexvert samples: kssPaint](https://sembiance.com/fileFormatSamples/image/kssPaint/)

## Original software

- [KSS-Paint (1985)](https://archive.org/details/a8b_KSS_Paint_1985_KSS) on archive.org

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 160 × 160 double-width pixels in four colours.

| Offset | Size | Contents |
|---|---|---|
| 0 | 6,400 | pixels, 2 bits each, 40 bytes per row |
| 6,400 | 4 | Atari colour values, background first |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KSS-Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KSS-Paint), CC0
- [recoil: `recoil.fu` line 16868](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16868)
