---
id: paintshop-pro-browser-cache
name: "PaintShop Pro Browser Cache"
also_known_as: []
kinds: ["raster"]
extensions: ["jbf"]
mime_types: []
platforms: []
developers: ["Jasc Software"]
first_released: "~1998"
date_basis: "estimate, with a sourced limit of >=1992"
registry_ids:
  just_solve: "PaintShop Pro Browser Cache"
  pronom: ["fmt/217"]
  wikidata: ["Q28205588"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PaintShop Pro Browser Cache

PaintShop Pro Browser Cache is a thumbnail image format associated with [PaintShop Pro](../p/paintshop-pro.md). The file is usually named "pspbrwse.jbf", and contains thumbnails of other image files in the same directory.

There are two known major versions of the format. Version 1.x contains images in a variant of [BMP](../b/bmp.md) format, and version 2.x contains embedded [JPEG](../j/jpeg.md) files.

## How to recognise it

Files begin with a 15-byte signature: "`JASC BROWS FILE`".

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0, 1.1 | not found | Paint Shop Pro 3 to 5; 8-bit bitmaps with their own run-length coding | [jbfinspect](https://github.com/0x09/jbfinspect/blob/master/jbfinspect.c) |
| 1.3 | not found | a different run-length code | same |
| 2.x | not found | Paint Shop Pro 6 and later; thumbnails are JPEG files | same |

PRONOM has one record for all of them: [fmt/217](https://pronom.nationalarchives.gov.uk/fmt/217).

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | decodes the picture: takes out the thumbnails |
| jbfinspect (C, open source) | decodes the picture: parser with the format described in its source |
| XnView | named in its format list, depth unknown |
| PNGCrushCS | reads; its layout came from other readers and its author saw no sample |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

[jbfinspect.c](https://github.com/0x09/jbfinspect/blob/master/jbfinspect.c) - Reverse-engineered file format specification included in source.

## Samples

- [dexvert samples: paintShopProBrowserCache](https://sembiance.com/fileFormatSamples/archive/paintShopProBrowserCache/)

## Original software

None recorded yet.

## Related formats

- [PaintShop Pro](../p/paintshop-pro.md): the program that wrote it
- [BMP](../b/bmp.md) and [JPEG](../j/jpeg.md): what the thumbnails are stored as

## Technical specification

Little-endian, except the version. A 1,024-byte header holds the signature, major and minor version, number of pictures, the folder path and the volume label. Entries follow one after another, each with the file name, size in pixels, colour depth, file size and date, then the thumbnail.

Version 1 entries hold a Windows bitmap header and run-length-coded 8-bit pixels; the palette is fixed and not stored. Version 2 entries hold a JPEG with its length in front.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PaintShop_Pro>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaintShop_Pro_Browser_Cache), CC0
- [deark: `modules/jbf.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/jbf.c)
- <https://github.com/0x09/jbfinspect>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PaintShopBrowser`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PaintShopBrowser)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 321
- [jbfinspect: `jbfinspect.c`](https://github.com/0x09/jbfinspect/blob/master/jbfinspect.c)
