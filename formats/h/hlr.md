---
id: hlr
name: "HLR"
also_known_as: []
kinds: ["raster"]
extensions: ["hlr"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "HLR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hlr"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# HLR

HLR is a graphics format for the ZX Spectrum. It's also known as a "Attributes Gigascreen" image.

## How to recognise it

`.hlr` files are exactly 1628 bytes long

Names other tools give it: `GigaScreen bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| [zx-image](https://github.com/moroz1999/zx-image) | turns the picture into PNG or GIF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: GigaScreen](https://en.wikipedia.org/wiki/ZX_Spectrum_graphic_modes#GigaScreen)
- [zx-image: lowresgs.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/lowresgs.md): the layout; the repository has files for AI tools (`AGENTS.md`, `CLAUDE.md`)

## Samples

- [dexvert samples: hlr](https://sembiance.com/fileFormatSamples/image/hlr/)

## Original software

Not found. archive.org and the list of PC tools at [vtrd.in](https://vtrd.in/pcutilz.php) were looked at on 28 December 2026. The list has converters for Gigascreen pictures, such as [GfxSpeConvertor 0.01](https://vtrd.in/pcutilz/GSC001.ZIP) and [MultiArtist 0.96](https://vtrd.in/pcutilz/MULTA096.zip), but none is said to write `.hlr`.

## Related formats

- [Gigascreen](../g/gigascreen.md): the same idea, with pixels

## Technical specification

From RECOIL: 84 bytes of machine code that show the picture, 8 bytes with a pattern, and two sets of 768 colours from offsets 92 and 860. The computer shows them in turn. There are no other pixels: each square of 8 by 8 has the same pattern. zx-image reads the same places. It uses the eight pattern bytes for the eight rows of every square, one byte for eight pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HLR), CC0
- [recoil: `recoil.fu` line 6805](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6805)
- [zx-image: lowresgs.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/lowresgs.md)
