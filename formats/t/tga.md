---
id: tga
name: "TGA"
also_known_as: []
kinds: ["raster"]
extensions: ["tga", "icb", "vda", "vst"]
mime_types: []
platforms: []
developers: ["Truevision"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "TGA"
  pronom: ["x-fmt/367", "fmt/402"]
  wikidata: ["Q1063976"]
  loc: ["fdd000179", "fdd000180"]
  dexvert: ["tga"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# TGA

TGA (Targa) is a raster image file format developed by Truevision, Inc. (then named EPICenter) in 1984. Designed for use with MS-DOS color applications, TGA is the native format of Truevision's TARGA (Truevision Advanced Raster Graphics Adapter) boards, which were some of the first graphic cards for IBM-compatible PCs to support 24-bit RGB color encoding (sometimes termed truecolor).

Most TGA files are quite simple, but the format has the potential to be fairly complex.

TGA images are either uncompressed, or compressed with [run-length encoding](https://fileformats.archiveteam.org/wiki/run-length_encoding).

## How to recognise it

TGA files have no signature at the beginning of the file. They can be identified fairly reliably by testing whether the first 18 bytes have sensible values for TGA format, but that is nontrivial.

Some, but not all, TGA files have a signature at the end of the file. In that case, the last 18 bytes of the file are the ASCII characters "`TRUEVISION-XFILE.`", followed by a NUL byte (`0x00`). An example of a file ending in `TRUEVISION-XFILE.[0x00]` is seen at [dexvert samples](https://sembiance.com/fileFormatSamples/image/tga) (linked below in §Sample files) > <https://sembiance.com/fileFormatSamples/image/tga/test.tga>.

Names other tools give it: `Truevision TGA`, `Targa image data`, `image/x-tga`, `deark: tga (TGA)`, `image:TgaFormat`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Truevision TGA Bitmap | 1.0 | [x-fmt/367](https://pronom.nationalarchives.gov.uk/x-fmt/367) |
| Truevision TGA Bitmap | 2.0 | [fmt/402](https://pronom.nationalarchives.gov.uk/fmt/402) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| deark | decodes the picture |
| netpbm tgatoppm | decodes the picture |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| wuimg | decodes the picture |
| iio2png | decodes the picture |
| imconv (SDSC) | separate converter |
| iconvert | separate converter |
| GIMP | separate converter |
| tkimgConvert | separate converter |
| gameextractor | separate converter |
| GARbro | separate converter |
| XnView | named in its format list, depth unknown |
| imageAlchemy (run by dexvert, dos) | another old program |
| paintDotNet (run by dexvert, win7) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| noesis (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| canvas5 (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

TGA is widely supported. Software listed here has been semi-arbitrarily selected.
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pamtotga, tgatoppm
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Libtga](http://tgalib.sourceforge.net/)
- [deark](https://entropymine.com/deark/)
- [abydos](http://snisurset.net/code/abydos/)
- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)

## Documentation

- Truevision TGA File Format Specification, Version 2.0: [PostScript](http://googlesites.inequation.org/tgautilities) · [PDF](http://www.dca.fee.unicamp.br/~martino/disciplinas/ea978/tgaffs.pdf) · [HTML](http://www.ludorg.net/amnesia/TGA_File_Format_Spec.html)
- [Information extracted by Martin Reddy from Appendix C of the Truevision Technical Guide](http://www.martinreddy.net/gfx/2d/TGA.txt)
- [Another copy of the file](http://www.textfiles.com/programming/FORMATS/targafor.pro)
- [Picture format docs (of a number of formats including this one)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)

### More links

- [Wikipedia](https://en.wikipedia.org/wiki/Truevision_TGA)
- [TGA File Format Summary](https://www.fileformat.info/format/tga/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Creating TGA Image files](http://www.paulbourke.net/dataformats/tga/) By Paul Bourke, 1996.
- [TGA format chart](https://twitter.com/angealbertini/status/535565222652948480/photo/1)

## Samples

- <http://www.fileformat.info/format/tga/sample/index.htm>
- <https://samples.libav.org/image-samples/TGA/>
- <http://links.uwaterloo.ca/Repository/TGA/>
- <http://downloads.oldschoolbg.com/cstrike/gfx/env/>
- <https://github.com/timfel/tombexcavator/tree/master/data/TGA>
- [dexvert samples: tga](https://sembiance.com/fileFormatSamples/image/tga/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Files begin with an 18-byte fixed header, sometimes followed by other segments, followed by the pixel data. After the pixel data, there may be additional data elements referred to by an optional 26-byte file footer.

### Variant formats

Some Truevision products used their own variant or subset of TGA: ICB, VDA, or VST. Those and other TGA variants are listed here.

#### ICB

- File extension: .icb
- Full name: Image Capture Board

#### VDA

- File extension: .vda
- Full name: Video Display Adapter

#### VST

- File extension: .vst
- Full name: TrueVista or Truevision Vista

[XnView](https://fileformats.archiveteam.org/wiki/XnView) can read and write VST format. The format XnView supports seems to have more differences from TGA than are mentioned in the TGA 2.0 specification. There is an extra 18-byte header or ID field after the main header, with the signature "`IGCH`" at file offset 20.

#### PIX, BPX

- File extensions: .pix, .bpx

Refer to [Lumena PIX/BPX](../l/lumena-pix-bpx.md).

#### IVB

- File extension: .ivb

No details known. IVB is a file extension or variant format that [XnView](https://fileformats.archiveteam.org/wiki/XnView) claims to support.

### Versions

The first TGA format is now known as Original TGA Format, or (informally) TGA Version 1. It is characterized by the lack of a New TGA Format signature.

New TGA Format, or TGA Version 2.0, was released in 1989. It is characterized by a footer with a "TRUEVISION-XFILE" signature. It adds an optional "Extension Area" segment, with many standard metadata fields.

It also adds an optional "Developer Area" segment, which supports arbitrary custom data. A custom data item is tagged with a 16-bit integer identifier, similar to a [TIFF](../t/tiff.md) tag. There does not appear to be any published list of TGA tags, though tag 20 seems to be used for [Photoshop Image Resources](https://fileformats.archiveteam.org/wiki/Photoshop_Image_Resources).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TGA>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TGA), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 754
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/tga.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tga.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 448
