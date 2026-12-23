---
id: super-irg
name: "Super IRG"
also_known_as: []
kinds: ["raster"]
extensions: ["irg", "ir2"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Super IRG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["superIRG"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Super IRG

Pictures from Super IRG and Super IRG 2, which are graphics programs for the Atari 8-bit computers.

## How to recognise it

The first byte is 1. An `.irg` file has 18,310 bytes and an `.ir2` file has 18,314.

## Versions and variants

| Extension | Program | Colour bytes |
|---|---|---|
| `.irg` | Super IRG | 5 |
| `.ir2` | Super IRG 2 | 9 |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both kinds; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [dexvert samples: superIRG](https://sembiance.com/fileFormatSamples/image/superIRG/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The screen is made of 40x24 letters, and the file has its own letter shapes. Two such screens are shown in turn, so that their colours mix. The first bytes are the number 1 and the colours. Two sets of letter shapes with 1024 bytes each come next. The two screens, with 960 bytes each, end the file. From [RECOIL's `recoil.fu`, line 19179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Super_IRG), CC0
- [recoil: `recoil.fu` line 19179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179)
