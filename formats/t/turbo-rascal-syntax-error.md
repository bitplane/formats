---
id: turbo-rascal-syntax-error
name: "Turbo Rascal Syntax Error"
also_known_as: []
kinds: ["raster"]
extensions: ["flf"]
mime_types: []
platforms: ["Commodore 64", "VIC-20", "Amiga", "Atari ST", "Amstrad CPC", "DOS"]
developers: []
first_released: "<=2019"
date_basis: "sourced: the source code went online in May 2018, and RECOIL read the format in November 2019; between 2018 and 2019"
registry_ids:
  just_solve: "Turbo Rascal Syntax Error"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["flf"]
opened_by: "open tool"
status: researched
needs: []
---

# Turbo Rascal Syntax Error

A picture from the paint tool in Turbo Rascal Syntax Error (TRSE), a free kit for writing games and demos for old computers. One format is used for many machines.

## How to recognise it

The text `FLUFF64` at the start.

## Versions and variants

A number at 11 tells what kind of picture it is:

| Number | Picture |
|---|---|
| 1, 4, 5 | Commodore 64, many colours |
| 6 | Commodore 64, fine pixels |
| 7 | text screen of a Commodore PET |
| 9 | VIC-20 |
| 11 | PC with four colours (CGA) |
| 12, 13 | Amiga, 320x200 or 320x256 |
| 22 | Atari ST |
| 24, 25 | Amstrad CPC |

From RECOIL, which leaves out some other kinds.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the kinds above; no writing |
| Turbo Rascal Syntax Error | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TRSE source code](https://github.com/leuat/TRSE)

## Samples

- [dexvert samples: flf](https://sembiance.com/fileFormatSamples/image/flf/)

## Original software

- [TRSE](https://github.com/leuat/TRSE), free software

## Related formats

None known.

## Technical specification

The pixels follow after a short header that depends on the kind. PC, Amiga and Atari ST pictures have one byte for each pixel, and Amiga and Atari ST pictures have their colours after that. For the Commodore 64 there are 12 bytes for each cell of 8x8 pixels: eight for the pixels and four for the colours. From [RECOIL's `recoil.fu`, line 21032](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L21032).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/leuat/TRSE> and [RECOIL news](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Turbo_Rascal_Syntax_Error), CC0
- [recoil: `recoil.fu` line 21032](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L21032)
