---
id: paintpro
name: "PaintPro"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Bernd Lohr"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "PaintPro"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["paintPro"]
opened_by: "open tool"
status: researched
needs: []
---

# PaintPro

PaintPro is a paint program for the Atari ST, published in 1986 by Abacus Software, and by Data Becker in Germany. Earlier versions were called PlusPaint ST. Its pictures can be one or two screens high.

## How to recognise it

`.pic` files are 32,034 bytes long, or 64,034 bytes for double-height pictures. The first two bytes give the screen mode. There is no signature.

## Versions and variants

| Variant | Size | Source |
|---|---|---|
| Standard: 320x200, 640x200 or 640x400 | 32,034 bytes | [Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/PaintPro_ST/PlusPaint_ST) |
| Double height: 320x400, 640x400 or 640x800 | 64,034 bytes | same |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both sizes; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: PaintPro ST/PlusPaint ST](https://temlib.org/AtariForumWiki/index.php/PaintPro_ST/PlusPaint_ST)

## Samples

- [dexvert samples: paintPro](https://sembiance.com/fileFormatSamples/image/paintPro/)

## Original software

- PaintPro 1.21; [Atarimania](https://www.atarimania.com/games/atari-st-utilities-paintpro-28304) has the program and a scanned manual

## Related formats

- [DEGAS image](../d/degas-image.md): standard files are identical to uncompressed DEGAS pictures

## Technical specification

The same as an uncompressed DEGAS picture: a 16-bit mode word, 16 palette words, then the ST screen bitmap, big-endian. Double-height files just have a bitmap twice as long.

The Atari-Forum Wiki gives two file sizes: 32,034 bytes, and 64,034 with double height (320 × 400, 640 × 400 or 640 × 800 pixels).

## Open questions and notes

None recorded yet.

## Sources

- Date: [Atarimania: PaintPro](https://www.atarimania.com/games/atari-st-utilities-paintpro-28304)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaintPro), CC0
- [recoil: `recoil.fu` line 12904](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12904)
- [Atari Forum Wiki: PaintPro ST/PlusPaint ST](https://temlib.org/AtariForumWiki/index.php/PaintPro_ST/PlusPaint_ST)
