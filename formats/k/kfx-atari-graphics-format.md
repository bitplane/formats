---
id: kfx-atari-graphics-format
name: "KFX (Atari graphics format)"
also_known_as: []
kinds: ["raster"]
extensions: ["kfx"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "KFX (Atari graphics format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kfx"]
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# KFX (Atari graphics format)

KFX is a graphics format for the Atari line of computers with unknown origin.

## How to recognise it

By the `.kfx` extension only; RECOIL also checks that the file is exactly 420 bytes long.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 56 × 60, two colours, black background |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: kfx](https://sembiance.com/fileFormatSamples/image/kfx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a bare bitmap, 56 × 60 pixels, 1 bit per pixel, 7 bytes per row and 420 bytes in all. There is no header, palette or compression. A set bit is white.

## Open questions and notes

- The program that made these files is not known.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KFX_(Atari_graphics_format)), CC0
- [recoil: `recoil.fu` line 16550](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16550)
