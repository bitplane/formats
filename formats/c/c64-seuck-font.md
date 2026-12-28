---
id: c64-seuck-font
name: "C64 SEUCK font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["g"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Sensible Software"]
first_released: "1987"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# C64 SEUCK font

The letters for a game made with the Shoot-'Em-Up Construction Kit, a program by Sensible Software for making shooting games.

## How to recognise it

The file starts `42 00` and has exactly 514 bytes. The extension is `.g`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 514 bytes, 64 characters |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeG`

## Samples

None recorded yet.

## Original software

- [Shoot-'Em-Up Construction Kit](https://archive.org/details/d64_Shoot_Em-Up_Construction_Kit_1987_Outlaw_Productions), 1987, for the Commodore 64

It was not opened for this page.

## Related formats

- [Shoot-'Em-Up Construction Kit](../s/shoot-em-up-construction-kit.md): other files of the same program

## Technical specification

From RECOIL's source. After the first 2 bytes come 64 characters of 8 × 8 pixels, 8 bytes each. There are no colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Shoot-'Em-Up_Construction_Kit>
- [recoil: `recoil.fu` line 10505](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10505)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
