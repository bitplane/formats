---
id: gxa-bethesda-softworks
name: "GXA (Bethesda Softworks)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gxa", "rmp", "bmp"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "~1996"
date_basis: "sourced"
registry_ids:
  just_solve: "GXA (Bethesda Softworks)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xCarGraphics"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GXA (Bethesda Softworks)

GXA (also known as XCar graphics; correct name and origin unknown) is a graphics resource format that was used by a few video games. A file contains one or more raster images.

Games known to use GXA:
- T-Mek, by Atari Games, published by Time Warner Interactive and others. DOS version by Bits Corporation, a.k.a. Bits Studios.
- XCar: Experimental Racing, by Bethesda Softworks and Media Technology
- The Elder Scrolls Adventures: Redguard, by Bethesda Softworks

## How to recognise it

GXA files start with ASCII "`BMHD`", and end with "`END `".

They usually (always?) have bytes (hex) `00 00 00 22` at offset 4, and ASCII "`BPAL`" at offset 42.

Note: It's rare but possible for a Windows [BMP](../b/bmp.md) file to accidentally start with "`BMHD`", so it could be mistaken for GXA. It doesn't help that both formats can use file extension .bmp.

Names other tools give it: `XCar Graphics`.

## Versions and variants

wuimg knows three kinds of packing: 0 is none, 1 is run lengths, and 2 is not understood.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: plain and with run lengths; refuses packing 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- <https://discmaster.textfiles.com/browse/22879/PC%20Action%20Issue%2075%20(Febraio%201999).iso/redguard/redguarddemo.exe/data1.cab/Common_Files/system>
- [dexvert samples: xCarGraphics](https://sembiance.com/fileFormatSamples/image/xCarGraphics/)

## Original software

- The Elder Scrolls Adventures: Redguard; XCar: Experimental Racing; T-Mek: DOS games

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

GXA has inconsistent endianness. Chunk lengths are big-endian; most other fields are little-endian.

From wuimg: the header part `BMHD` has 34 bytes, with the number of pictures at its offset 32. A palette follows in `BPAL`. Each picture has a small header with its width, height and packing, then one byte per pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GXA_(Bethesda_Softworks)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GXA_(Bethesda_Softworks)), CC0
- [wuimg: `src/lib/bethesda.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (XCar Graphics)
