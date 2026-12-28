---
id: sun-raster
name: "Sun Raster"
also_known_as: []
kinds: ["raster"]
extensions: ["sun", "ras", "rast", "rs", "sr", "scr", "im1", "im8", "im24", "im32"]
mime_types: []
platforms: ["SunOS"]
developers: ["Sun Microsystems"]
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Sun Raster"
  pronom: ["x-fmt/184"]
  wikidata: []
  loc: []
  dexvert: ["sunRaster"]
opened_by: "library"
status: researched
needs: []
---

# Sun Raster

Sun Raster, or Sun Rasterfile, is an image file format associated with Sun operating systems. It supports grayscale, paletted, and full color images. Images may be uncompressed, or use [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding) compression.

## How to recognise it

Files begin with signature bytes `59 a6 6a 95`.

Names other tools give it: `Sun Raster bitmap`, `image/x-sun-raster`, `piped sunrast sequence (sunrast_pipe)`, `deark: sunras`, `Sun Raster File :ras:`.

## Versions and variants

The header has a type number:

| Type | Meaning |
|---|---|
| 0 | old; the length field may be 0 |
| 1 | standard; not packed |
| 2 | packed |
| 3 | colours in the order red, green, blue |
| 4 | converted from TIFF |
| 5 | converted from IFF |
| FFFF | experimental |

PRONOM has one entry, [x-fmt/184](https://pronom.nationalarchives.gov.uk/x-fmt/184).

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes |
| netpbm rasttopnm | reads; `pnmtorast` writes |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| tkimgConvert | separate converter |
| XnView | named in its format list, depth unknown |
| deark | partial |
| canvas (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- <https://web.archive.org/web/20121105022732/http://www.fileformat.info/format/sunraster/spec/index.htm> (archived copy)
- <http://www.martinreddy.net/gfx/2d/RAS.txt>
- <https://web.archive.org/web/20151028183004/https://hg.java.net/hg/solaris-x11~x-s12-clone/file/b0bfd498768f/open-src/data/rasterfile/sun-src> (archived copy)

### More links

- [Sun Raster File Format Summary](https://www.fileformat.info/format/sunraster/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [MultimediaWiki article](https://wiki.multimedia.cx/index.php/Sun_rasterfile): the header and the packing; it also names a depth of 4 bits with a palette
- [Sun Raster](https://en.wikipedia.org/wiki/Sun_Raster)
- [RASTFILE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSUNRAS%2FRASTFILE.TXT) and [SUN_RAS.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSUNRAS%2FSUN_RAS.TXT): the header file `rasterfile.h`, and a description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20150523181231/http://samples.libav.org/image-samples/sunrast/> (archived copy) (Caution: 32bpp.ras dated 2012 has color channels in the wrong order.)
- [dexvert samples: sunRaster](https://sembiance.com/fileFormatSamples/image/sunRaster/)
- [MARBLES.SUN](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FSUNRAS%2FMARBLES.SUN), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [Sun icon](../s/sun-icon.md)

## Technical specification

High byte first. The header has eight 32-bit numbers: signature, width, height, bits per pixel, length of the data, type, kind of palette and length of the palette. Pixels have 1, 8, 24 or 32 bits; the MultimediaWiki also names 4 bits with a palette. Lines are filled up to a multiple of 16 bits. 24-bit colours are stored blue first, except in type 3. The palette has all reds, then all greens, then all blues.

In packed files, a byte of 80 (hex) starts a run: the next byte is the count - 1 and the one after it the value. `80 00` is only 2 bytes long and stands for a single byte of 80. All other bytes stand for themselves. Runs can go on from one row into the next.

The top row comes first, and the highest bit of a byte is on the left. In pixels of 32 bits an unused byte comes first, then the colours. The kind of palette is 0 for none and 1 for red, green, blue. Without a palette, 8-bit pictures are grey, and in pictures of 1 bit a 1 is black for [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/sunras.c) and [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/SunImagePlugin.py); the Encyclopedia of Graphics File Formats says the opposite.

What the ArchiveTeam wiki says:

### Format details

Files have a fixed 32-byte header, followed by an optional color palette, followed by the image data.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Sun_Raster>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sun_Raster), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/sunRaster.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sunRaster.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 432
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 742
- <https://www.fileformat.info/format/sunraster/egff.htm>
- [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [MultimediaWiki article](https://wiki.multimedia.cx/index.php/Sun_rasterfile)
- [Sun Raster](https://en.wikipedia.org/wiki/Sun_Raster)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
