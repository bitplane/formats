---
id: raw-bitmap
name: "Raw bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["raw", "rgb", "yuv"]
mime_types: []
platforms: []
developers: []
first_released: "?1960"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Raw bitmap"
  pronom: ["x-fmt/185"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Raw bitmap

By a raw bitmap image format, we refer to the loosely-defined class of raster image formats in which the file contains only a list of pixel colors, and nothing else.

Raw bitmap formats are generally not portable, and are best used for temporary files. There is no algorithm to decode an arbitrary raw bitmap image file, but a human expert can often do so, given enough effort.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Raw Bitmap | not given | [x-fmt/185](https://pronom.nationalarchives.gov.uk/x-fmt/185) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| netpbm rawtoppm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Some image editors are capable of importing (some) raw bitmap formats, after prompting the user for information about the image's dimensions, color format, etc.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
  - Formats named CMYK, CMYKA, GRAY, MONO, PAL, RGB, RGBA, RGBO, UYVY, YCbCr, YCbCrA, YUV (complete image)
  - Formats named A, B, C, G, K, M, O, R, Y (single sample)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)
  - `rgbff` - RGB/RGBA, in various orders and padding, planar, premultiplied-alpha, etc
  - `bitff` - Indexed colour images, with 1, 2, 4, or 8 bits per pixel, various kinds of bit orders and packing
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

None found yet.

## Samples

- [dexvert samples: rawBitmap](https://sembiance.com/fileFormatSamples/image/rawBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

This type of "raw" format is not related to the [digital negative formats](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors) used by many digital cameras. There, the word "raw" refers to the fact that the image has not been post-processed, and does not refer to the structure of the file.

### Details

The scope of "raw bitmap" formats cannot be precisely defined, but typical characteristics include:
- No header or footer
- Uncompressed
- Does not use a color palette
- Cannot be decoded without external information, such as:
  - Color type and sample order (RGB, BGR, grayscale, etc.)
  - Image width in pixels
  - Row padding logic
  - [Byte order](https://fileformats.archiveteam.org/wiki/Endianness) and/or [bit order](https://fileformats.archiveteam.org/wiki/bit_order)

### Variations

It is a matter of opinion whether the types of formats described in the section should be considered to be raw bitmap formats.

Some image formats are structured as raw bitmaps, but can still be reliably decoded just by knowing the name of the format, because all images in that format have the same attributes. Examples include [Sony Mavica 411](../s/sony-mavica-411.md) and [PGF (Portfolio Graphics)](../p/pgf-portfolio-graphics.md).

Many older formats, especially those associated with home computer systems, are (more or less) just a dump of the computer's video memory. They often use a standard color palette, and can be reliably decoded if you know the name of the format. The pixels and/or the bits corresponding to a particular pixel are often arranged in (what today seems like) an unusual order. Examples include many [Apple II graphics formats](https://fileformats.archiveteam.org/wiki/Apple_II_graphics_formats) and [Atari graphics formats](https://fileformats.archiveteam.org/wiki/Atari_graphics_formats).

Some formats do have a header, but it is insufficient to reliably decode the image. The PC variant of [BSAVE Image](../b/bsave-image.md) is an example.

Some formats contain only one plane of an image, e.g. only the red samples.

## Open questions and notes

- ImageMagick must be told the size and depth
- the file does not hold them

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Raw_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 386
- [im: `coders/rgb.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/rgb.c)
