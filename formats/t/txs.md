---
id: txs
name: "TXS"
also_known_as: []
kinds: ["raster"]
extensions: ["txs"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "TXS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["txs"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# TXS

TXS is a graphics format for the Atari 8-bit line of computers. Little is known about it.

## How to recognise it

The file always has 262 bytes and starts with `FF FF 00 06 FF 06` (hex).

## Versions and variants

None recorded. A similar format, `.tx0`, has 257 bytes and no program header.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 262 bytes with a program header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL.

## Samples

- [dexvert samples: txs](https://sembiance.com/fileFormatSamples/image/txs/)

## Original software

Not found. The name was looked for in the titles of archive.org, together with "Atari".

## Related formats

None known.

## Technical specification

The first six bytes are the header of an Atari program file. Then come 256 bytes, one for each block of a 16x16 picture. Each value from 0 to 15 is a shade of gray. From [RECOIL's `recoil.fu`, line 16755](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16755).

## Open questions and notes

- The program that made these files was not found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TXS), CC0
- [recoil: `recoil.fu` line 16775](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16775)
