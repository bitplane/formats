---
id: psd
name: "PSD"
also_known_as: []
kinds: ["raster"]
extensions: ["psd"]
mime_types: ["image/vnd.adobe.photoshop"]
platforms: []
developers: ["Adobe"]
first_released: ">=1990"
date_basis: "sourced"
registry_ids:
  just_solve: "PSD"
  pronom: ["x-fmt/92"]
  wikidata: ["Q2141903"]
  loc: ["fdd000523"]
  dexvert: ["psd"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# PSD

PSD is the native layered raster graphics file format of the [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop) program line. The format has gone through multiple versions, each being downwards (but not always upwards) compatible.

PSD is a partially-documented proprietary format. It is very large and complex. Despite this, decoding the primary image of a PSD file is often fairly simple. If an application claims to support PSD, that could mean just about anything.

## How to recognise it

PSD files begin with bytes `'8' 'B' 'P' 'S' 0x00 0x01`.

Names other tools give it: `Photoshop Bild`, `image/vnd.adobe.photoshop`, `piped psd sequence (psd_pipe)`, `Photoshop Large Document Format`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Adobe Photoshop | not given | [x-fmt/92](https://pronom.nationalarchives.gov.uk/x-fmt/92) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| iio2png | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |
| iconvert | separate converter |
| XnView | named in its format list, depth unknown |
| deark | stored pictures only |
| paintDotNet (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| canvas5 (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

#### Viewers, editors, and converters

- [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

#### Libraries and tools

- [PSD.rb](https://github.com/layervault/psd.rb) (Ruby)
- [psd-tools](https://pypi.python.org/pypi/psd-tools/) (Python)
- [Libpsd](https://sourceforge.net/projects/libpsd/) (C)
- [psdump](https://github.com/alco/psdump) (C++; uses Libpsd)

## Documentation

- [Adobe Photoshop File Formats Specification](https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) (current version)
  - Other versions (from archive.org): [2010-07](https://web.archive.org/web/20110109163057/http://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) · [2012-06](https://web.archive.org/web/20120910224552/http://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) · [2012-12](https://web.archive.org/web/20121209170357/http://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) · [2013-06](https://web.archive.org/web/20130725152233/http://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) · [2013-10](https://web.archive.org/web/20160617040616/https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) · [2016-06](https://web.archive.org/web/20160701113240/https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) · [2016-08](https://web.archive.org/web/20160917163012/http://www.adobe.com/devnet-apps/photoshop/fileformatashtml/)
- [Photoshop File Formats Specification V6.0 Release 2](https://oldschoolprg.x10.mx/downloads/ps6ffspecsv2.pdf)
- [PHOTOSDK.PDF](ftp://ftp.ora.com/pub/examples/gff/CDROM/GFF/VENDSPEC/ADOBEPHO/PHOTOSDK.PDF) - Adobe Photoshop 3.0.4 SDK
  - [ADOBE.TXT](ftp://ftp.ora.com/pub/examples/gff/CDROM/GFF/VENDSPEC/ADOBEPHO/ADOBE.TXT) - Photoshop 3.0.4 File Format
- [PHOTOSHP.TXT](ftp://ftp.ora.com/pub/examples/gff/CDROM/GFF/VENDSPEC/ADOBEPHO/PHOTOSHP.TXT) - Adobe Photoshop 2.5 File Format
- [PSD.rb: Anatomy of a PSD File](https://github.com/layervault/psd.rb/wiki/Anatomy-of-a-PSD-File)

### More links

See also [Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop).

- [Adobe Photoshop](https://en.wikipedia.org/wiki/Adobe_Photoshop)
- [Adobe Photoshop website](https://www.adobe.com/products/photoshop.html)
- [Adobe Photoshop File Format Summary](https://www.fileformat.info/format/psd/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Open-Source PSD import code from GIMP](http://git.gnome.org/browse/gimp/tree/plug-ins/file-psd)

#### Commentary

- [Rant about PSD format in comments of a program's source code](https://github.com/gco/xee/blob/7aec0d65f776fa59c58eb6cf163b59dd4f1de3bd/XeePhotoshopLoader.m#L108)
- [Some thoughts about the PSD format](https://jnack.com/blog/2009/05/04/some_thoughts_about_the_psd_format/), in response to above's comments

## Samples

- "Free PSD" websites are abundant. Some examples:
  - [PsdKing](http://www.psdking.eu/)
  - [psdGraphics](http://www.psdgraphics.com/)
  - [Freepik → PSD](http://www.freepik.com/free-psd)
- [tombexcavator samples](https://github.com/devbrain/tombexcavator/tree/master/data/PSD)
- [dexvert samples: psd](https://sembiance.com/fileFormatSamples/image/psd/)

## Original software

None recorded yet.

## Related formats

- [PSB](../p/psb.md)
- [PhotoDeluxe](../p/photodeluxe.md) (PDD)

See [Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop) for other related formats.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

#### Compression

Images are usually compressed with [PackBits](https://fileformats.archiveteam.org/wiki/PackBits), or uncompressed. "Zip" compression, which apparently means [zlib](https://fileformats.archiveteam.org/wiki/zlib), is also supported.

#### Text encoding

PSD files often contain both [Unicode](https://fileformats.archiveteam.org/wiki/Unicode) and non-Unicode text. It's not clear whether there is a good way to determine the encoding of the non-Unicode text. Some sources claim [MacRoman](https://fileformats.archiveteam.org/wiki/MacRoman), which is true in many cases, but other encodings have been observed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PSD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PSD), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/psd.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/psd.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 32
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 651
