---
id: paintshop-pro
name: "PaintShop Pro"
also_known_as: []
kinds: ["raster"]
extensions: ["psp", "pspimage", "jbr", "pspbrush", "jsl", "pfr", "tub"]
mime_types: []
platforms: []
developers: ["Corel, Jasc Software"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "PaintShop Pro"
  pronom: ["fmt/349"]
  wikidata: ["Q51034765"]
  loc: []
  dexvert: ["paintShopPro"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# PaintShop Pro

PaintShop Pro has been a fairly popular commercial graphic program since the 1990s. Originally released as "Paint Shop" by JASC Software, it soon became PaintShop Pro (with "PaintShop" officially written as one CamelCased word, though it's often written unofficially as two words). In 2004, it was acquired by Corel.

Many standard graphic formats including [GIF](../g/gif.md), [JPEG](../j/jpeg.md), and [PNG](../p/png.md) are supported, but there is also a native PaintShop Pro format. These files, stored in a format allowing the preservation of the distinct layers of a PSP image for editing, are normally found with the extension .psp (or sometimes .pspimage in later versions), but some other specialized image types with other extensions are also used.

See also [PaintShop Pro Browser Cache](../p/paintshop-pro-browser-cache.md).

## How to recognise it

#### File extensions

- .psp is the traditional extension used for PaintShop Pro native-format images.

- .pspimage is used in some later versions of PSP (X4+) for images (previously stored in .psp files).

- .jbr is used for brushes.

- .pspbrush is used by some PSP versions for brushes.

- .jsl is used for shape files.

- .pfr is used for frame files.

- .tub is used for picture tube graphics files (objects which can be placed into images).

#### PRONOM and Wikidata

| Software Version | File Format Version | Hex Value | PRONOM | Wikidata |
|---|---|---|---|---|
| Paint Shop Pro Image |  |  |  | [Q28206822](https://www.wikidata.org/wiki/Q28206822) |
| Paint Shop Pro 5 | 3.0 | 03 | [x-fmt/233](https://pronom.nationalarchives.gov.uk/x-fmt/233) | [Q48623521](https://www.wikidata.org/wiki/Q48623521) |
| Paint Shop Pro 6 | 4.00 | 04 | [x-fmt/377](https://pronom.nationalarchives.gov.uk/x-fmt/377) | [Q52834540](https://www.wikidata.org/wiki/Q52834540) |
| Paint Shop Pro 7 | 5.0 | 05 | [x-fmt/234](https://pronom.nationalarchives.gov.uk/x-fmt/234) | [Q48623760](https://www.wikidata.org/wiki/Q48623760) |
| Paint Shop Pro 8 | 6.0 | 06 | [x-fmt/297](https://pronom.nationalarchives.gov.uk/x-fmt/297) | [Q52060012](https://www.wikidata.org/wiki/Q52060012) |
| Paint Shop Pro 9 | 7 | 07 | [x-fmt/298](https://pronom.nationalarchives.gov.uk/x-fmt/298) | [Q52060199](https://www.wikidata.org/wiki/Q52060199) |
| Paint Shop Pro 10 | 8 | 08 | [x-fmt/376](https://pronom.nationalarchives.gov.uk/x-fmt/376) | [Q52830687](https://www.wikidata.org/wiki/Q52830687) |
| Paint Shop Pro 11 | 9 | 09 | [fmt/348](https://pronom.nationalarchives.gov.uk/fmt/348) | [Q51034568](https://www.wikidata.org/wiki/Q51034568) |
| Paint Shop Pro 12-X3 | 10 | 0A | [fmt/349](https://pronom.nationalarchives.gov.uk/fmt/349) | [Q51034765](https://www.wikidata.org/wiki/Q51034765) |
| Paint Shop Pro X4-X7 | 12 | 0C |  |  |
| Paint Shop Pro X8-2021 | 13 | 0D |  |  |
| Paint Shop Pro 2022 | 14 | 0E |  |  |
| Paint Shop Pro 2023 | 15 | 0F |  |  |
| [PaintShopPro Browser Cache File](../p/paintshop-pro-browser-cache.md) |  |  | [fmt/217](https://pronom.nationalarchives.gov.uk/fmt/217) | [Q28205588](https://www.wikidata.org/wiki/Q28205588) |

Names other tools give it: `Paint Shop Pro Image`, `Corel Paint Shop Pro Bild Datei`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Paint Shop Pro Image | 10 | [fmt/349](https://pronom.nationalarchives.gov.uk/fmt/349) |

## What opens it

| Program | What it does |
|---|---|
| GIMP | decodes the picture: its source reads layers of .psp; adjustment and vector layers and layer masks are not supported |
| XnView | named in its format list, depth unknown |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)
- [Canvas](https://fileformats.archiveteam.org/wiki/Canvas)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [Some sample picture tube files](http://www.angelfire.com/on2/LuxurysTubes/)
- [dexvert samples: paintShopPro](https://sembiance.com/fileFormatSamples/image/paintShopPro/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File format specs

- [PSP file format specification v3](https://web.archive.org/web/20050712042055/<http://telegraphics.com.au/svn/pspformat/trunk/psp5spec.pdf)>
- [PSP file format specification v4](https://web.archive.org/web/20220314151636/<http://telegraphics.com.au/svn/pspformat/trunk/psp6spec.pdf)>
- [PSP file format specification v5](https://web.archive.org/web/20050712092409/<http://telegraphics.com.au/svn/pspformat/trunk/psp7spec.pdf)>
- [PSP file format specification v6](https://web.archive.org/web/20220314151644/<http://telegraphics.com.au/svn/pspformat/trunk/psp8spec.pdf)>
- [PSP file format specification v7](https://ftpmirror.your.org/pub/misc/ftp.corel.com/pub/documentation/PSP/PSP%20File%20Format%20Specification%207.pdf)
- [PSP file format specification v8](https://ftpmirror.your.org/pub/misc/ftp.corel.com/pub/documentation/PSP/PSP%20File%20Format%20Specification%208.pdf.zip)

### Other links and references

- [Official site](http://www.corel.com/corel/product/index.jsp?&mapcounter=2&pid=prod5100069)
- [Wikipedia article](https://en.wikipedia.org/wiki/PaintShop_Pro)
- [Supported file types list](http://www.michelespaintshop.com/forum/viewtopic.php?f=20&t=243)
- [All about tubes](http://www.pinoy7.com/psptutorials/misc-abouttubes.shtml)
- [Create your own picture tubes](http://www.corel.com/content/pdf/paintshop/tutorials/286PictureTubes.pdf)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PaintShop_Pro>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaintShop_Pro), CC0
- `sources/p3/gimp/gimp-file-psp.c` (survey file; public link needed)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 324
- [dexvert: `src/format/image/paintShopPro.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/paintShopPro.js)
