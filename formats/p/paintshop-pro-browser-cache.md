---
id: paintshop-pro-browser-cache
name: "PaintShop Pro Browser Cache"
also_known_as: []
kinds: ["raster"]
extensions: ["jbf"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "estimate, with a sourced limit of >=1992"
registry_ids:
  just_solve: "PaintShop Pro Browser Cache"
  pronom: ["fmt/217"]
  wikidata: ["Q28205588"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# PaintShop Pro Browser Cache

PaintShop Pro Browser Cache is a thumbnail image format associated with [PaintShop Pro](../p/paintshop-pro.md). The file is usually named "pspbrwse.jbf", and contains thumbnails of other image files in the same directory.

There are two known major versions of the format. Version 1.x contains images in a variant of [BMP](../b/bmp.md) format, and version 2.x contains embedded [JPEG](../j/jpeg.md) files.

## How to recognise it

Files begin with a 15-byte signature: "`JASC BROWS FILE`".

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| PaintShop Pro Browser Cache File | not given | [fmt/217](https://pronom.nationalarchives.gov.uk/fmt/217) |

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | decodes the picture: takes out the thumbnails |
| jbfinspect (C, open source) | decodes the picture: parser with the format described in its source |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: published spec; built from three other readers, no sample seen; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [jbfinspect](http://github.com/0x09/jbfinspect)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Supports version 2.x only?)
- [deark](https://entropymine.com/deark/)

## Documentation

[jbfinspect.c](https://github.com/0x09/jbfinspect/blob/master/jbfinspect.c) - Reverse-engineered file format specification included in source.

## Samples

- [dexvert samples: paintShopProBrowserCache](https://sembiance.com/fileFormatSamples/archive/paintShopProBrowserCache/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PaintShop_Pro>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaintShop_Pro_Browser_Cache), CC0
- [deark: `modules/jbf.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/jbf.c)
- <https://github.com/0x09/jbfinspect>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PaintShopBrowser`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PaintShopBrowser)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 321
