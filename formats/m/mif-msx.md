---
id: mif-msx
name: "MIF (MSX)"
also_known_as: ["MSX Interchange Format"]
kinds: ["raster"]
extensions: ["mif"]
mime_types: []
platforms: ["MSX2"]
developers: []
first_released: "<=1996"
date_basis: "sourced"
registry_ids:
  just_solve: "MIF (MSX)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["msxInterchangeFormat"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# MIF (MSX)

A packed picture format for MSX2 and MSX2+ computers. It belongs to a package called MIF Tools.

## How to recognise it

There is no signature. The first byte gives the screen mode: 0 to 9, or 16 and up for interlaced pictures. The extension is `.mif`, which several other formats use too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture in all the screen modes below |
| MIF2BMP | old converter for DOS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [mifui2.1.zip](http://www.msx.org/download/download/2013/12/mifui2.1.zip) → samples/*.mif
- [dexvert samples: msxInterchangeFormat](https://sembiance.com/fileFormatSamples/image/msxInterchangeFormat/)

## Original software

- [MIF package 2.1](http://www.msx.org/downloads/mif-package-v21). The site does not allow automatic visits, so this link was not checked. The ArchiveTeam wiki thinks that it only writes the format.
- [MIF2BMP.EXE](http://www.geocities.ws/SiliconValley/Vista/2653/mif2bmp.zip) ([archived copy](https://web.archive.org/web/20151028190326/http://www.geocities.ws/SiliconValley/Vista/2653/mif2bmp.zip)) for DOS: only reads

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | screen mode: 0 = screen 5, 1 = 6, 2 = 7, 3 = 8, 4 = 10, 5 = 12, 9 = 3. 16 and up are interlaced |
| 2 | 32 | 16 colours; left out in modes 3 and 5 |
| 34, or 2 | | packed pixels |

The packing is a kind of LZW. A 0 bit is followed by the number of an earlier piece of the picture, which is repeated with one byte more. A 1 bit is followed by a plain byte. The numbers start with 2 bits and grow.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MIF_(MSX)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MIF_(MSX)), CC0
- [recoil: `recoil.fu` line 8425](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8425)
