---
id: p4i
name: "P4I"
also_known_as: []
kinds: ["raster"]
extensions: ["p4i"]
mime_types: []
platforms: ["Commodore 16/116/Plus4"]
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "P4I"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["p4i"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# P4I

A picture for the Commodore 16, 116 and Plus/4. RECOIL knows three kinds under this extension: Botticelli hires pictures, Multi Botticelli multicolour pictures and small 128x64 logos.

## How to recognise it

Names other tools give it: `Picasso 64 Image`, `Saracen Paint Image`, `Koala Paint`.

Multicolour files have `MULT` at offset 0x3FC. The other kinds have no signature: readers go by the extension and the file size. The tool names above belong to C64 formats of similar size, so they look like false matches.

## Versions and variants

| Variant | Size | What it holds | Source |
|---|---|---|---|
| Botticelli | 10,050 bytes | 320x200, two colours per 8x8 cell | [RECOIL's `recoil.fu`, line 10420](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10420) |
| Multi Botticelli | 10,050 bytes, with `MULT` at offset 0x3FC | 160x200, four colours per cell | same |
| Logo | 2,050 bytes | 128x64, four fixed colours | same |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all three kinds listed above; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: p4i](https://sembiance.com/fileFormatSamples/image/p4i/)

## Original software

- Botticelli and Multi Botticelli, going by the names in RECOIL's format list. No copy was looked for.

## Related formats

None recorded yet.

## Technical specification

No header beyond two bytes at the start. In the 10,050-byte kinds the brightness of each cell is at offset 2, its colour at offset 0x402, and the 8,000-byte bitmap at 0x802, stored cell by cell, eight bytes each. Multicolour files keep the two shared colours at 0x400 and 0x401. The logo kind is only a bitmap from offset 2. Nothing is compressed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/P4I), CC0
- [recoil: `recoil.fu` line 10420](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10420)
- [RECOIL format list](https://recoil.sourceforge.net/formats.html), under Commodore 16/116/Plus4
