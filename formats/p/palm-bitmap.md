---
id: palm-bitmap
name: "Palm bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["palm"]
mime_types: []
platforms: ["Palm OS"]
developers: ["Palm"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of >=1996"
registry_ids:
  just_solve: "Palm bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["palmBitmap"]
opened_by: "library"
status: researched
needs: ["date", "specification"]
---

# Palm bitmap

Palm bitmap, or Palm BitmapType (also called Palm Pilot Tbmp, Palm Pilot Bitmap, Palm pixmap, etc.), is a native bitmap format of Palm OS. It supports a variety of image types and compression schemes.

It can be found embedded in some Palm file formats, and apparently has also been used by itself as a file format. In a [PRC](https://fileformats.archiveteam.org/wiki/PRC_(Palm_OS)) file, resources named "Tbmp", "tAIB", and probably others, use this format.

## How to recognise it

Names other tools give it: `deark: palmbitmap`.

## Versions and variants

| Version | Palm OS | What changed | Source |
|---|---|---|---|
| 0 | 1 | header without a version number | [Trantor: Palm native image format](http://www.trantor.de/kawt/doc/palmimages.html) |
| 1 | 3 | pixel size field, colour table | same |
| 2 | 3.5 | transparency and run-length coding | same |
| 3 | not found | longer header, screen density, 32-bit offset to the next image | ArchiveTeam wiki, from the Palm OS Reference |

Palm OS 3.0 came out on 9 March 1998 ([Wikipedia](https://en.wikipedia.org/wiki/Palm_OS)).

## What opens it

| Program | What it does |
|---|---|
| Pillow | writes only; can't read |
| ImageMagick | reads versions 0 to 2, with no, scanline or run-length compression; writes the same versions |
| deark | reads |
| netpbm palmtopnm | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Palm OS Reference](https://web.archive.org/web/20191224145412/https://stuff.mit.edu/afs/sipb/user/yonah/docs/Palm%20OS%20Reference.pdf) (archived copy) - See "BitmapType" and "BitmapTypeV..." sections starting on p. 518
- [Palm Native Image Format](http://www.trantor.de/kawt/doc/palmimages.html)

## Samples

Many [PRC](https://fileformats.archiveteam.org/wiki/PRC_(Palm_OS)) files contain embedded Palm bitmaps.
- [dexvert samples: palmBitmap](https://sembiance.com/fileFormatSamples/image/palmBitmap/)

## Original software

None recorded yet.

## Related formats

- [Palm Database ImageViewer](../p/palm-database-imageviewer.md): a different Palm picture format, not a wrapper for this one

## Technical specification

What the ArchiveTeam wiki says:

### Packing

From [ImageMagick](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/palm.c) and [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/palmbitmap.c). In a packed picture, the packed size stands before the pixels: 2 bytes, or 4 in version 3. Neither reader relies on it. Rows have `rowBytes` bytes, from top to bottom, and the highest bits of a byte are the left pixel. In 1, 2 and 4 bits without a colour table, 0 is white.

- ScanLine: for each 8 bytes of a row there is a byte of flags, highest bit first. 1 means that the byte follows, 0 that it is the same as in the row above. ImageMagick reads all bytes of the first row, whatever its flags say.
- RLE: pairs of a count and a value. Nothing is added to the count.
- PackBits: as in TIFF, but with 16 bits per pixel the units are 2 bytes. Only deark reads it.

The flags at offset 6 are `8000` packed, `4000` colour table, `2000` transparency and `0400` direct colour (hex). An entry of the colour table has 4 bytes: its number, red, green, blue. Pixels of 16 bits have 5 bits of red on top, 6 of green and 5 of blue. In version 2 they are preceded by 8 bytes: the number of bits of red, green and blue, an empty byte, and the transparent colour (an empty byte, red, green, blue).

### Format details

There can be multiple images in a file. Each image begins with a header. In some cases the header is followed by a color table, or a "DirectInfoType" structure. The pixel data follows.

There are about four different versions of the bitmap format. This section summarizes the information in the Palm OS Reference (see the Links section below), and uses some terms defined there. It does not include every detail. "Same" means the field is the same as in the previous version. Different bitmap versions often appear in the same file.

Some newer-format bitmaps begin with an extra 16-byte "dummy" header, whose would-be pixelSize field is set to 0xff. This header must be skipped over to get to the real header.

Multi-byte numeric fields are normally big-endian. Little-endian variants of the format evidently exist, but are not covered here. For one thing, the documentation implies there is a V3 variant with version=0x83.

#### Header

| Offs. | BitmapTypeV0 | BitmapTypeV1 | BitmapTypeV2 | BitmapTypeV3 |
|---|---|---|---|---|
| 0 | width<Int16> | same | same | same |
| 2 | height<Int16> | same | same | same |
| 4 | rowBytes<UInt16> | same | same | same |
| 6 | flags<BitmapFlagsType>valid flags: compressed [unset=uncompressed, set=ScanLine] | flags<BitmapFlagsType>valid flags: compressed [unset=uncompressed, set=ScanLine], hasColorTable | flags<BitmapFlagsType>valid flags: compressed [unset=uncompressed, set=use compressionType field], hasColorTable, hasTransparency, directColor | flags<BitmapFlagsType>valid flags: compressed [unset=uncompressed, set=use compressionType field], hasColorTable, hasTransparency, directColor, noDither |
| 8 | reserved | pixelSizevalid values: 1, 2, 4, 8(?)(The documentation doesn't list 8, but such images exist.) | pixelSizevalid values: 1, 2, 4, 8, 16 | pixelSizevalid values: 1, 2, 4, 8, 16(The documentation doesn't list 16, but that looks like a clerical error.) |
| 9 | reserved=0 | version=1 | version=2 | version=3 |
| 10 | reserved | nextDepthOffset<UInt16>(in 4-byte units) | same | size (header size) |
| 11 | pixelFormat<PixelFormatType>0=Indexed, 1=565, 2=565LE, 3=IndexedLE |  |  |  |
| 12 | reserved | reserved | transparentIndex | unused |
| 13 | compressionType<BitmapCompressionType>0=ScanLine, 1=RLE, 2=PackBits, 255=None | same |  |  |
| 14 | reserved | reserved | reserved | density<DensityType>72=kDensityLow, 108=kDensityOneAndAHalf, ... |
| 16 | (end of header) | (end of header) | (end of header) | transparentValue<UInt32> |
| 20 |  |  |  | nextBitmapOffset<UInt32>(in bytes) |
| 24 | (additional fields could exist here) |  |  |  |

#### Color table

Images with ≤ 8 bits/pixel may, or may not, use a custom color table (palette) contained in the file.

Some educated guesses about color tables: If there is no custom color table (i.e. if the hasColorTable flag is not set, or the number of colors in the color table is 0), then images with ≤ 4 bits/pixel are grayscale, and 8-bit images use a standard color table. The standard color table may be found in the source code of programs that support this format.

The color table begins with a "numEntries" field, about which the documentation says "high bits (numEntries > 256) reserved." Images with numEntries=4096 have been observed, which actually have 256 entries.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Palm_OS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Palm_bitmap), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 540
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/palmBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/palmBitmap.js)
- [ImageMagick: `coders/palm.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/palm.c#L338)
- [Pillow: `src/PIL/PalmImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/PalmImagePlugin.py)
- <http://www.trantor.de/kawt/doc/palmimages.html>
