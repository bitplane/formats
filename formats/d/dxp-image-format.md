---
id: dxp-image-format
name: "DXP (image format)"
also_known_as: []
kinds: ["raster"]
extensions: ["dxp"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced"
registry_ids:
  just_solve: "DXP (image format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dxpCompressedBitmap"]
opened_by: "open tool"
status: researched
needs: []
---

# DXP (image format)

DXP (official name unknown) is a graphics file format that was used in some video games.

Most files use [zlib](https://fileformats.archiveteam.org/wiki/zlib) compression, though some are uncompressed.

See also [DXA (video format)](https://fileformats.archiveteam.org/wiki/DXA_(video_format)).

## How to recognise it

DXP files start with ASCII "`DXP1`".

Names other tools give it: `DXP compressed bitmap`, `deark: dxp_image`.

## Versions and variants

Files are plain (method 0) or packed with zlib (method 1). TrID and deark know only the signature `DXP1`.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: 16- and 24-bit pictures; others are refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dexter-net.h](https://discmaster.textfiles.com/view/27092/MF_UK_178_1.iso/DiscContents/Software/Games%20toolkit/CornerChaos%201.1c/cornerchaos-osx.dmg/CornerChaos.app/Contents/Frameworks/dexter-net.h) on DiscMaster, from the ArchiveTeam wiki; not checked

## Samples

- [MacFormat UK Cover CDs](https://archive.org/details/macformat-mf-uk-cds) → MF_UK_160_2.iso → DiscContent/Games/Barkanoid Demo/data/gfx/...
- [DiscMaster search](https://discmaster.textfiles.com/search?detection=44585031*&sortBy=b3sum&showItemName=showItemName)
- [dexvert samples: dxpCompressedBitmap](https://sembiance.com/fileFormatSamples/image/dxpCompressedBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Big-endian. From deark: `DXP1`, width and height (2 bytes each), bits per pixel (1 byte), packing method (1 byte: 0 or 1), packed size (4 bytes), then the pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DXP_(image_format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DXP_(image_format)), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [deark: `modules/misc2.c` line 4207](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c#L4207)
