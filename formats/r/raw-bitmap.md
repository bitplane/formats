---
id: raw-bitmap
name: "Raw bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["raw", "rgb", "yuv", "mono", "cmyk", "cmyka", "ycbcr", "ycbcra"]
mime_types: []
platforms: []
developers: []
first_released: "<=2000"
date_basis: "sourced limit: XnView's format list of January 2000 names it; our estimate without a source: perhaps 1960"
registry_ids:
  just_solve: "Raw bitmap"
  pronom: ["x-fmt/185"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Raw bitmap

Not one format, but a name for files that have only pixels and nothing else. There is no size, no colour information and no signature, so somebody has to know these. They are best for short use inside one program.

## How to recognise it

It cannot be recognised. Sometimes the size of the file helps: width × height × bytes per pixel must fit. The extension `.raw` is used for many other things too, such as the raw photos of cameras.

## Versions and variants

Kinds that ImageMagick keeps apart by a name of their own (the file itself does not say which it is):

| Name | What is in the file | Source |
|---|---|---|
| `MONO` | 1 bit per pixel, 1 is white. The **lowest** bit is the leftmost pixel. Rows fill whole bytes. With `-endian LSB` 1 is black | [`mono.c`](https://github.com/ImageMagick/ImageMagick/blob/6d39f39749511086df74c76f3190b106399f8ea1/coders/mono.c) |
| `CMYK`, `CMYKA` | cyan, magenta, yellow and black, and in the second one opacity | [`cmyk.c`](https://github.com/ImageMagick/ImageMagick/blob/6d39f39749511086df74c76f3190b106399f8ea1/coders/cmyk.c) |
| `YCbCr`, `YCbCrA` | brightness and two colour differences for each pixel, all at full size, and in the second one opacity | [`ycbcr.c`](https://github.com/ImageMagick/ImageMagick/blob/6d39f39749511086df74c76f3190b106399f8ea1/coders/ycbcr.c) |

The last two kinds can be stored in four ways, chosen with `-interlace`: all values of one pixel together (`none`), row by row with one colour after the other (`line`), one whole colour after the other (`plane`), or each colour in a file of its own (`partition`), with the endings `.C`, `.M`, `.Y`, `.K`, or `.Y`, `.Cb`, `.Cr`, and `.A` for the opacity.

More kinds of file without a header:

- **"R4" picture.** A row of 32-bit floating point numbers, as SAOimage reads it. The Amiga program [sao2pgm](https://aminet.net/gfx/conv/sao2pgm.readme) by Stefano Agostinelli changes it into PGM; the size must be given.
- **Kodak `/RGB`.** 24 bits per pixel, red first. [ChangeFSI](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/ChangeFSI) for RISC OS takes the size from the first digit after the first `_` in the name of the file: 5 is 768 × 512, 1 is 1536 × 1024 and 2 is 3072 × 2048.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes, if the size and depth are given. It has names such as `RGB`, `GRAY`, `CMYK`, `YUV` and `MONO`, and others for one colour only (`R`, `G`, `B`) |
| Netpbm | `rawtoppm` decodes the picture, if the size is given |
| [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) | `rgbff` and `bitff` read many orders of colours and bits |
| [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer) | listed by the ArchiveTeam wiki |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None, as there is no one format.

## Samples

- [dexvert samples: rawBitmap](https://sembiance.com/fileFormatSamples/image/rawBitmap/)

## Original software

None recorded yet.

## Related formats

Files that are only pixels, but have a known size or one more small part:

- [Sony Mavica 411](../s/sony-mavica-411.md), [PGF (Portfolio Graphics)](../p/pgf-portfolio-graphics.md): always the same size, so they can be read
- [BSAVE](../b/bsave-image.md): has a header, but it does not say enough
- [YUV](../y/yuv.md): raw video pictures
- Many screens of old home computers are a copy of the computer's memory

## Technical specification

To read such a file one must know:

- the width, and whether rows are filled up to a fixed length
- the order of the colours (RGB, BGR, grey and so on) and whether they are mixed or one after another
- the number of bits, and the order of bytes and bits
- how many bytes to skip at the beginning, if any

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20000118231501/http://perso.wanadoo.fr:80/pierre.g/html/formatsgb.html), archived 18 January 2000
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Raw_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 386
- [im: `coders/rgb.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/rgb.c)
