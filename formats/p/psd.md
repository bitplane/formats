---
id: psd
name: "PSD"
also_known_as: []
kinds: ["raster"]
extensions: ["psd"]
mime_types: ["image/vnd.adobe.photoshop"]
platforms: []
developers: ["Adobe"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "PSD"
  pronom: ["x-fmt/92"]
  wikidata: ["Q2141903"]
  loc: ["fdd000523"]
  dexvert: ["psd"]
opened_by: "library"
status: researched
needs: []
---

# PSD

PSD is the native layered raster graphics file format of the [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop) program line. The format has gone through multiple versions, each being downwards (but not always upwards) compatible.

PSD is a partially-documented proprietary format. It is very large and complex. Despite this, decoding the primary image of a PSD file is often fairly simple. If an application claims to support PSD, that could mean just about anything.

## How to recognise it

PSD files begin with bytes `'8' 'B' 'P' 'S' 0x00 0x01`.

Names other tools give it: `Photoshop Bild`, `image/vnd.adobe.photoshop`, `piped psd sequence (psd_pipe)`, `Photoshop Large Document Format`.

## Versions and variants

The version number in the file has always been 1. New Photoshop versions add new blocks instead. Adobe published descriptions for Photoshop 2.5, 3.0.4, 6.0 and later, listed under Documentation. PRONOM lists the format as [x-fmt/92](https://pronom.nationalarchives.gov.uk/x-fmt/92). The larger [PSB](../p/psb.md) has version number 2.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| iio2png | decodes the picture |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| deark | stored pictures only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

#### Viewers, editors, and converters

- [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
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
- [PHOTOSHP.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FADOBEPHO%2FPHOTOSHP.TXT): the format of Photoshop 2.5, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [ADOBE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FADOBEPHO%2FADOBE.TXT): part of the software development kit of Photoshop 3.0.4, July 1995, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- "Free PSD" websites are abundant. Some examples:
  - [PsdKing](http://www.psdking.eu/)
  - [psdGraphics](http://www.psdgraphics.com/)
  - [Freepik → PSD](http://www.freepik.com/free-psd)
- [tombexcavator samples](https://github.com/devbrain/tombexcavator/tree/243a63a918283b781e5cf03893d4582259a6013f/data/PSD) (dead link, no archived copy found)
- [dexvert samples: psd](https://sembiance.com/fileFormatSamples/image/psd/)
- [MARBLES.PTS](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FADOBEPHO%2FMARBLES.PTS), [MARBLES.PHO](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FADOBEPHO%2FMARBLES.PHO), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [PSB](../p/psb.md)
- [PhotoDeluxe](../p/photodeluxe.md) (PDD)

See [Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop) for other related formats.

## Technical specification

High byte first. The file has five parts: a header with the size, channels, bits per channel and colour kind; the palette; a list of settings; the layers; and the finished picture. The finished picture is there so that other programs need not combine the layers. Channels are stored one after another, not mixed.

From Adobe's description and [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/PsdImagePlugin.py):

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `8BPS` |
| 4 | 2 | version, 1 |
| 6 | 6 | empty |
| 12 | 2 | number of channels, with those for transparency |
| 14 | 4 | height |
| 18 | 4 | width |
| 22 | 2 | bits per channel: 1, 8, 16 or 32 |
| 24 | 2 | colour kind: 0 black and white, 1 grey, 2 palette, 3 RGB, 4 CMYK, 7 several channels, 8 two colours, 9 Lab |

- Then come the palette, the settings and the layers, each with its length in front (4 bytes, not counting itself). A palette has 768 bytes: all reds, then all greens, then all blues. For a finished picture without layers, a reader can skip the other two.
- The finished picture starts with 2 bytes for the packing: 0 none, 1 PackBits, 2 zip, 3 zip with differences.
- With PackBits, a table comes first: the packed length of each row, 2 bytes each, for all rows of the first channel, then the second and so on. The rows follow in the same order, each packed on its own.
- CMYK values are stored inverted: 0 is full ink.
- In the layers, every channel of a layer has its own 2 bytes for the packing and its own table of row lengths.

What the ArchiveTeam wiki says:

### Format details

#### Compression

Images are usually compressed with [PackBits](https://fileformats.archiveteam.org/wiki/PackBits), or uncompressed. "Zip" compression, which apparently means [zlib](https://fileformats.archiveteam.org/wiki/zlib), is also supported.

#### Text encoding

PSD files often contain both [Unicode](https://fileformats.archiveteam.org/wiki/Unicode) and non-Unicode text. It's not clear whether there is a good way to determine the encoding of the non-Unicode text. Some sources claim [MacRoman](https://fileformats.archiveteam.org/wiki/MacRoman), which is true in many cases, but other encodings have been observed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.loc.gov/preservation/digital/formats/fdd/fdd000523.shtml>, the year of Photoshop 1.0
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PSD), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/psd.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/psd.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 32
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 651
- <https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
