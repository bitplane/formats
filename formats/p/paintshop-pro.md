---
id: paintshop-pro
name: "PaintShop Pro"
also_known_as: ["Paint Shop Pro", "PSP mask, frame, pattern and texture"]
kinds: ["raster"]
extensions: ["psp", "pspimage", "jbr", "pspbrush", "jsl", "pfr", "tub", "pspmask", "pspframe", "pat", "tex", "msk"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel, Jasc Software", "Jasc Software, later Corel"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "PaintShop Pro"
  pronom: ["fmt/349", "x-fmt/233", "x-fmt/377", "x-fmt/234", "x-fmt/297", "x-fmt/298", "x-fmt/376", "fmt/348"]
  wikidata: ["Q51034765"]
  loc: []
  dexvert: ["paintShopPro"]
opened_by: "open tool"
status: researched
needs: ["date"]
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

The software and PRONOM numbers are in the table above. Specifications were published for these file versions:

| File version | Program | Source |
|---|---|---|
| 3.0 | Paint Shop Pro 5 | notice dated 1998, quoted in [GIMP's reader](https://raw.githubusercontent.com/GNOME/gimp/master/plug-ins/common/file-psp.c) |
| 4.0 | Paint Shop Pro 6 | [specification](https://web.archive.org/web/20220314151636/http://telegraphics.com.au/svn/pspformat/trunk/psp6spec.pdf); adds adjustment layers and composite images |
| 5.0 | Paint Shop Pro 7 | [specification](https://web.archive.org/web/20050712092409/http://telegraphics.com.au/svn/pspformat/trunk/psp7spec.pdf); adds paper and pattern bitmaps |
| 6.0 | Paint Shop Pro 8 | [specification](https://web.archive.org/web/20220314151644/http://telegraphics.com.au/svn/pspformat/trunk/psp8spec.pdf) |
| 7.0 | Paint Shop Pro 9.01 | [specification, May 2005](https://ftpmirror.your.org/pub/misc/ftp.corel.com/pub/documentation/PSP/PSP%20File%20Format%20Specification%207.pdf) |

### Masks, frames, patterns and textures

Masks (`.pspmask`, `.msk`), picture frames (`.pspframe`, `.pfr`), patterns (`.pat`) and textures (`.tex`) use the same layout as ordinary pictures and begin with the same text. The extension tells what the file is for, and so does an extra block beside the picture. This comes from [PNGCrushCS: `PspFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Psp/PspFile.cs), which does not say where its layout is from.

## What opens it

| Program | What it does |
|---|---|
| GIMP | reads raster layers; not adjustment or vector layers or layer masks. Its source also has an export routine with a choice of no compression, RLE or LZ77 |
| XnView | NConvert lists PSP images, brushes, frames, masks, patterns, tubes and textures; how much it reads is not stated |
| PaintShop Pro | reads and writes; the program the format belongs to |
| PNGCrushCS (C#, LGPL-3.0) | decodes the picture; refuses version 3 files for want of a sample; its author checked written files with XnView |
| Canvas | named by the ArchiveTeam wiki and run by dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The published specifications are listed under Versions and variants and under Technical specification.
- [PNGCrushCS: `PspFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Psp/PspFile.cs), which explains that these files share one layout
- The [PaintShop Pro](../p/paintshop-pro.md) page links to the published layout

## Samples

- [Some sample picture tube files](https://web.archive.org/web/20130507103638/http://www.angelfire.com/on2/LuxurysTubes/) (archived copy)
- [dexvert samples: paintShopPro](https://sembiance.com/fileFormatSamples/image/paintShopPro/)

## Original software

None recorded yet.

## Related formats

- [PaintShop Pro Browser Cache](../p/paintshop-pro-browser-cache.md): thumbnails made by the same program
- [JASC palette](../j/jasc-palette.md): the palettes of the program

## Technical specification

Little-endian. The file starts with a 32-byte signature, `Paint Shop Pro Image File`, then the major and minor version. After that come blocks, each starting with `~BK`, a block type and a length: image attributes, creator data, layers, colour palette, thumbnails and so on. Each layer holds channels, stored raw, with run-length coding or with LZ77 (zlib in GIMP's reader). Composite images and thumbnails can also be JPEG.

What the ArchiveTeam wiki says:

### File format specs

- [PSP file format specification v3](https://web.archive.org/web/20050712042055/http://telegraphics.com.au/svn/pspformat/trunk/psp5spec.pdf)
- [PSP file format specification v4](https://web.archive.org/web/20220314151636/http://telegraphics.com.au/svn/pspformat/trunk/psp6spec.pdf)
- [PSP file format specification v5](https://web.archive.org/web/20050712092409/http://telegraphics.com.au/svn/pspformat/trunk/psp7spec.pdf)
- [PSP file format specification v6](https://web.archive.org/web/20220314151644/http://telegraphics.com.au/svn/pspformat/trunk/psp8spec.pdf)
- [PSP file format specification v7](https://ftpmirror.your.org/pub/misc/ftp.corel.com/pub/documentation/PSP/PSP%20File%20Format%20Specification%207.pdf)
- [PSP file format specification v8](https://ftpmirror.your.org/pub/misc/ftp.corel.com/pub/documentation/PSP/PSP%20File%20Format%20Specification%208.pdf.zip)

### Other links and references

- [Official site](http://www.corel.com/corel/product/index.jsp?&mapcounter=2&pid=prod5100069)
- [Wikipedia article](https://en.wikipedia.org/wiki/PaintShop_Pro)
- [Supported file types list](https://web.archive.org/web/20121117021807/http://www.michelespaintshop.com/forum/viewtopic.php?f=20&t=243) (archived copy)
- [All about tubes](http://www.pinoy7.com/psptutorials/misc-abouttubes.shtml)
- [Create your own picture tubes](http://www.corel.com/content/pdf/paintshop/tutorials/286PictureTubes.pdf)

## Open questions and notes

- 1990 is the release of Paint Shop 1.0. The `.psp` format is later: its first published specification is version 3.0, for Paint Shop Pro 5.
- The telegraphics.com.au copies of the specifications are gone; the archived ones still open.
- Needlework programs have other `.pat` files, among them [PCStitch](../p/pcstitch-pattern.md), [DesignaKnit](../d/designaknit-stitch-pattern.md), [Jane Greenoff's program](../j/jane-greenoff-cross-stitch.md), [Innova quilting machines](../i/innova-autopilot-pat.md) and [Saurer SHC](../s/saurer-shc-embroidery.md).

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PaintShop_Pro>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaintShop_Pro), CC0
- [GIMP: `file-psp.c`](https://raw.githubusercontent.com/GNOME/gimp/master/plug-ins/common/file-psp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 324
- [dexvert: `src/format/image/paintShopPro.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/paintShopPro.js)
- <https://en.wikipedia.org/wiki/PaintShop_Pro>
- Date of Masks, frames, patterns and textures: <https://en.wikipedia.org/wiki/PaintShop_Pro>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Psp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Psp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 325
