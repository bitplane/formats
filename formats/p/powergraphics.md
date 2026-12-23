---
id: powergraphics
name: "PowerGraphics"
also_known_as: []
kinds: ["raster"]
extensions: ["pgr"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PowerGraphics"
  pronom: ["fmt/1731"]
  wikidata: []
  loc: []
  dexvert: ["pgr"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PowerGraphics

PowerGraphics is a graphics program for the Atari line of computers.

## How to recognise it

`.pgr` files have ASCII "`PowerGFX`" at offset 8.

Names other tools give it: `PowerGraphics bitmap`.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads, by working through the colour changes on each line as the computer would; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: pgr](https://sembiance.com/fileFormatSamples/image/pgr/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

An Atari 8-bit program file that loads at address 0x8200. It holds a list of display modes for up to 240 lines, the starting colours, shapes for the sprites, a small program that changes colours during each line, and the picture itself. From [RECOIL's `recoil.fu`, line 20148](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20148).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PowerGraphics), CC0
- [recoil: `recoil.fu` line 20148](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20148)
