---
id: p4i
name: "P4I"
also_known_as: []
kinds: ["raster"]
extensions: ["p4i"]
mime_types: []
platforms: ["Commodore 16", "Commodore Plus/4"]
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
| Standard bitmap | 10,050 bytes, load address `00 18` ($1800) | 320x200, two colours per 8x8 cell, no background colour | [Plus/4 World encyclopedia](https://plus4world.powweb.com/plus4encyclopedia/500289) |
| Logo | 2,050 bytes | 128x64, four fixed colours | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all three kinds listed above; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Plus/4 World encyclopedia: graphics file formats](https://plus4world.powweb.com/plus4encyclopedia/500289): layouts of the bitmap and text screen files of the computer
- [Plus/4 World: Multi Botticelli](http://plus4world.powweb.com/software/Multi_Botticelli): the program and the memory layout of its pictures
- [GoDot: Botticelli loader](https://www.godot64.de/german/l_botticelli.htm): the parts of the file and its names on disk (in German)

## Samples

- [dexvert samples: p4i](https://sembiance.com/fileFormatSamples/image/p4i/)

## Original software

- Botticelli and Multi Botticelli, going by the names in RECOIL's format list. No copy was looked for.

## Related formats

- [Plus/4 MCFLI](plus4-mcfli.md): pictures with more colours for the same computer

## Technical specification

No header beyond two bytes at the start. In the 10,050-byte kinds the brightness of each cell is at offset 2, its colour at offset 0x402, and the 8,000-byte bitmap at 0x802, stored cell by cell, eight bytes each. Multicolour files keep the two shared colours at 0x400 and 0x401. The logo kind is only a bitmap from offset 2. Nothing is compressed.

The Plus/4 World encyclopedia gives these details. The two bytes at the start are the load address: $1800 for a standard bitmap, $7800 for Botticelli. The brightness and colour maps have 1,000 bytes each, one for each cell. In a two-colour picture the brightness of clear pixels is in the high half of the byte and that of set pixels in the low half; in the colour map it is the other way round. In a multicolour picture, 0x400 holds the colour for the pixel value 11 and 0x401 that for 00. Both bytes have their halves swapped when compared with the registers of the video chip. In Multi Botticelli files `MULT` stands in the unused bytes just before them. The standard bitmap has no background colour.

In a multicolour picture, the pixel value 01 has its brightness in the low half of the first map and its colour in the high half of the second; for 10 it is the other way round. The bitmap of a logo is stored in strips 8 bits wide, from left to right, with 64 bytes each (RECOIL).

## Open questions and notes

- Plus/4 World dates Multi Botticelli to 1988, but marks the year as not confirmed.
- GoDot's page says that multicolour names start with `M.` and two-colour ones with `G.`, and that such files can also have the load address $1800.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/P4I), CC0
- [recoil: `recoil.fu` line 10420](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10420)
- [RECOIL format list](https://recoil.sourceforge.net/formats.html), under Commodore 16/116/Plus4
- [Plus/4 World encyclopedia: graphics file formats](https://plus4world.powweb.com/plus4encyclopedia/500289)
- [Plus/4 World: Multi Botticelli](http://plus4world.powweb.com/software/Multi_Botticelli)
- [GoDot: Botticelli loader](https://www.godot64.de/german/l_botticelli.htm)
