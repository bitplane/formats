---
id: pl4
name: "PL4"
also_known_as: []
kinds: ["raster"]
extensions: ["pl4"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Sascha Springer"]
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PL4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pl4"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PL4

A picture format for the Atari ST by Sascha Springer. It shows two pictures in turn, so that the eye mixes their colours.

## How to recognise it

Not recorded yet.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads and mixes the two pictures; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki copy at temlib.org: PL4 file format](https://temlib.org/AtariForumWiki/index.php/PL4_file_format)

## Samples

- [dexvert samples: pl4](https://sembiance.com/fileFormatSamples/image/pl4/)

## Original software

None recorded yet.

## Related formats

- [DEGAS](../d/degas-image.md): the two pictures inside
- [Pearl Soft PL4 picture](pearl-soft-pl4.md): another format with this ending

## Technical specification

The whole file is packed with LZ4. Unpacked it is 64,070 bytes: two DEGAS low-resolution screens of 320x200 with 16 colours, each with a resolution word, a palette and 32,000 bytes of picture. The second starts at offset 32,036.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PL4), CC0
- [recoil: `recoil.fu` line 13871](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13871)
- <https://temlib.org/AtariForumWiki/index.php/PL4_file_format>
