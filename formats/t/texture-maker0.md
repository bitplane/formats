---
id: texture-maker0
name: "Texture Maker0"
also_known_as: []
kinds: ["texture"]
extensions: ["tx0"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Texture Maker0"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tx0"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Texture Maker0

Texture Maker0 is a graphics format for the Atari line of computers. Little is known about it.

## How to recognise it

No signature. The file is always 257 bytes long.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from RECOIL.

## Samples

- [dexvert samples: tx0](https://sembiance.com/fileFormatSamples/image/tx0/)

## Original software

Not found. "Texture Maker" was looked for in the titles of archive.org, together with "Atari".

## Related formats

None known.

## Technical specification

A pattern of 16x16 blocks. Each byte is a brightness from 0 to 15, and the last byte gives the colour for the whole picture. From [RECOIL's `recoil.fu`, line 16769](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16769).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Texture_Maker0), CC0
- [recoil: `recoil.fu` line 16769](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16769)
