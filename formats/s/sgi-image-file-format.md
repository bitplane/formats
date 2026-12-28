---
id: sgi-image-file-format
name: "SGI (image file format)"
also_known_as: []
kinds: ["raster"]
extensions: ["sgi", "bw", "rgb", "rgba"]
mime_types: []
platforms: ["IRIX"]
developers: ["Paul Haeberli"]
first_released: "<=1995"
date_basis: "sourced limit: the date of version 0.95 of the description; our estimate without a source: about 1986"
registry_ids:
  just_solve: "SGI (image file format)"
  pronom: ["x-fmt/140"]
  wikidata: ["Q7514956"]
  loc: []
  dexvert: ["sgi"]
opened_by: "library"
status: researched
needs: ["date"]
---

# SGI (image file format)

SGI image (also known as IRIS, and sometimes called RGB or Irix RGB) is a raster image file format. It is associated with an image library used on Silicon Graphics workstations. The image may be uncompressed, or use [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding) compression.

## How to recognise it

Files start with `01 DA`. The next byte is 0 for plain or 1 for run-length coding, and the one after is the number of bytes for each value, 1 or 2.

## Versions and variants

| Specification | Year |
|---|---|
| 0.95 | 1995 |
| 0.97 (draft) | 1996 |
| 1.00 | 1996 |

The years are from Wikipedia. PRONOM lists it as [x-fmt/140](https://pronom.nationalarchives.gov.uk/x-fmt/140).

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads both kinds; writes only without packing |
| ImageMagick | reads and writes |
| image-extras | reads |
| netpbm sgitopnm | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| iconvert | separate converter |
| GIMP | separate converter |
| tkimgConvert | separate converter |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |
| deark | partial |
| hiJaakExpress (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [libimage](http://svn.osgeo.org/grass/grass/branches/releasebranch_5_5/src.contrib/CERL/SGI/libimage/)

## Documentation

- The SGI Image File Format, Draft version 0.97: [ftp.sgi.com archive](https://archive.org/details/ftp.sgi.com-archive) → [sgi/graphics/SGIIMAGESPEC](https://archive.org/download/ftp.sgi.com-archive/ftp.sgi.com/sgi/graphics/SGIIMAGESPEC)
- [The SGI Image File Format, Version 1.00](http://paulbourke.net/dataformats/sgirgb/sgiversion.html)
  - Another copy: [ftp.sgi.com_June2018](https://archive.org/details/ftp.sgi.com_June2018) → [ftp.sgi.com/sgi/graphics/grafica/sgiimage.html](https://archive.org/download/ftp.sgi.com_June2018/ftp.sgi.com_June2018.tar/ftp.sgi.com%2Fsgi%2Fgraphics%2Fgrafica%2Fsgiimage.html)
- [SGI RGB Image Format](http://paulbourke.net/dataformats/sgirgb/)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Silicon_Graphics_Image)
- [SGI Image File Format File Format Summary](https://www.fileformat.info/format/sgiimage/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [SGIIMAGE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSGIIMAGE%2FSGIIMAGE.TXT): description by Silicon Graphics, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [RGB.tar.Z](http://ftp.funet.fi/index/graphics/packages/volvis/RGB.tar.Z)
- [dexvert samples: sgi](https://sembiance.com/fileFormatSamples/image/sgi/)
- [MARBLES.SGI](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FSGIIMAGE%2FMARBLES.SGI), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

#### File structure

SGI image files start with a 512-byte fixed header, most of which is unused. If the image is uncompressed, the pixel data follows. Compressed images have a scan-line table, followed by the compressed pixel data.

The pixel data is stored bottom-up.

From deark's [`sgiimage.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/sgiimage.c); numbers have the high byte first:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 2 | `01 DA` |
| 2 | 1 | 0 plain, 1 packed |
| 3 | 1 | bytes per value, 1 or 2 |
| 4 | 2 | 1 for a single row, 2 for one channel, 3 for several |
| 6 | 6 | width, height, number of channels, 2 bytes each |
| 12 | 8 | smallest and largest value, 4 bytes each |
| 20 | 4 | empty |
| 24 | 80 | name |
| 104 | 4 | 0 normal; 1, 2 and 3 are the obsolete kinds below |

- Channels are stored one after another: all rows of red, then green, blue and alpha.
- In packed files two tables start at byte 512: the places of all rows from the start of the file, then the packed lengths of all rows, 4 bytes for each. The order is the same: all rows of the first channel, bottom row first, then those of the next.
- The lower 7 bits of a count tell how many values follow; nothing is added. If bit 7 is set, they are plain; if not, the next value is repeated. A count of 0 ends the row. With 2 bytes per value the counts have 2 bytes too, and only the low byte is used.

#### Image types

The following image types are supported:
- Grayscale, 8 or 16 bits/sample
- RGB, 8 or 16 bits/sample
- RGBA, 8 or 16 bits/sample
- RGB 3-3-2, 8 bits/pixel (obsolete)
- Colormapped (but no palette is stored in the file) (obsolete)
- Colormap (file contains only a palette; no image) (obsolete)
- Grayscale+alpha images also exist, though they're not covered in the specification.

## Open questions and notes

- Pillow writes only uncompressed files
- No year before 1995 was found on Paul Bourke's pages, on Wikipedia or in the Encyclopedia of Graphics File Formats.

## Sources

- Date, as a limit: version 0.95 of the description, see "Versions and variants"
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SGI_(image_file_format)), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/sgi.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sgi.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 408
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 705
- [pillow: `src/PIL/SgiImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/SgiImagePlugin.py)
- <https://en.wikipedia.org/wiki/Silicon_Graphics_Image>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
