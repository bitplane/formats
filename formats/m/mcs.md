---
id: mcs
name: "MCS"
also_known_as: []
kinds: ["raster"]
extensions: ["mcs"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MCS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mcs"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# MCS

Pictures for 8-bit Atari computers, made of characters with their own fonts. RECOIL's source mentions a disk with a slide show called "Super Bilder". Nothing more is known about where they come from.

## How to recognise it

Files are exactly 10,185 bytes long and have no signature. The extension is `.mcs`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: mcs](https://sembiance.com/fileFormatSamples/image/mcs/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The picture is 160×192.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 9 | colours |
| 9 | 8,192 | eight fonts, one for every three rows of characters |
| 8,201 | 960 | 40×24 characters |
| 9,161 | 640 | hardware sprites that add colour behind the characters |
| 9,801 | 384 | seems unused |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MCS), CC0
- [recoil: `recoil.fu` line 18942](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18942)
