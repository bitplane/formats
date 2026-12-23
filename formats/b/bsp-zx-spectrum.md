---
id: bsp-zx-spectrum
name: "BSP (ZX Spectrum)"
also_known_as: ["Border Screen by Trefi"]
kinds: ["raster"]
extensions: ["bsp"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Trefi"]
first_released: "~2010"
date_basis: "estimate, with a sourced limit of <=2020"
registry_ids:
  just_solve: "BSP (ZX Spectrum)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zxBSP"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# BSP (ZX Spectrum)

A picture for the ZX Spectrum, with or without a border around the usual screen area. It can hold two pictures that are shown in turn, so that their colours mix.

## How to recognise it

The file starts with the letters `bsp`. The extension is `.bsp`.

## Versions and variants

The byte at offset 3 tells the kind: `40` is set if there is a border, `80` if there are two pictures.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: with or without border, one or two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBsp`

## Samples

- [dexvert samples: zxBSP](https://sembiance.com/fileFormatSamples/image/zxBSP/)

## Original software

None recorded yet.

## Related formats

- [Border Screen](../b/border-screen.md): another format with a border

## Technical specification

From RECOIL's source. The header has 70 bytes; with a border and two pictures it has 72, and the last two give the place of the second border. Each picture is an ordinary ZX Spectrum screen of 6,912 bytes. The border comes last and is packed as runs: the lowest three bits of a byte are the colour, the others the length. With a border the picture has 384 × 304 pixels, else 256 × 192.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (reads it since version 5.1.0, 8 September 2020)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BSP_(ZX_Spectrum)), CC0
- [recoil: `recoil.fu` line 7222](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7222)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
