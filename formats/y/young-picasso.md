---
id: young-picasso
name: "Young Picasso"
also_known_as: []
kinds: ["raster"]
extensions: ["yp"]
mime_types: []
platforms: ["DOS"]
developers: ["Scarborough Digital"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Young Picasso"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["youngPicasso"]
opened_by: "open tool"
status: researched
needs: []
---

# Young Picasso

Young Picasso is a paint program for DOS, designed for children. It was developed by Scarborough Digital, later Blueview Software. Some versions of it (at least 1.3-1.5) have an associated .YP raster graphics format.

## How to recognise it

YP files start with bytes (hex) `50 00 00 50 00 00 52 00 00`, containing ASCII characters "P", "P", "R". This probably stands for [Packed Pixel Run](../f/fastgraph-pixel-run-format.md), not Pablo Picasso's monogram.

Names other tools give it: `Young Picasso`, `deark: young_picasso`.

## Versions and variants

Versions 1.3 to 1.5 of the program write `.yp` files. Version 3.0 uses PCX and BMP instead.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: Fastgraph run-length data with the 16-colour PC palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Young Picasso
  - [v1.3](http://cd.textfiles.com/swoverload/DISC2/DIR35/YP130.ZIP)
  - [v1.4](http://cd.textfiles.com/nightowl/nopv09/031A/YP140.ZIP)
  - [v1.5](http://cd.textfiles.com/cream/cream02/GAMES/YP150.ZIP)
  - [v1.5 at Internet Archive](https://archive.org/details/YoungPicasso_1020)
  - [v3.0](http://cd.textfiles.com/cream/cream04/educate/yp30.zip) - Does not support YP format. Supports [PCX](../p/pcx.md) and [BMP](../b/bmp.md) instead.
- With difficulty, [Fastgraph software](../f/fastgraph-pixel-run-format.md) could be used.

## Documentation

The layout comes from the wiki and deark.

## Samples

- [dexvert samples: youngPicasso](https://sembiance.com/fileFormatSamples/image/youngPicasso/)

## Original software

- [Young Picasso 1.5](https://archive.org/details/YoungPicasso_1020) for DOS, on archive.org

## Related formats

- [Fastgraph pixel run](../f/fastgraph-pixel-run-format.md): the same packing

## Technical specification

The width is in the bytes at 9 (high) and 12 (low), and the height in those at 15 and 18. The pixels are packed as runs, start at 24 and begin with the bottom line. Each has one of the 16 standard PC colours, which are not in the file. From [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c).

What the ArchiveTeam wiki says:

### Format details

YP format is a profile of [Fastgraph Packed Pixel Run format](../f/fastgraph-pixel-run-format.md). It uses a standard color palette, and a special header designed for compatibility. The header is 24 bytes, with two of every 3 bytes having value 0. Whether the header is specific to Young Picasso is unknown.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Young_Picasso>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Young_Picasso), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
