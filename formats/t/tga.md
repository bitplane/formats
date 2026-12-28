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
status: researched
needs: []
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

| Version | Date | What changed |
|---|---|---|
| 1.0 | 1984 | first version: [x-fmt/367](https://pronom.nationalarchives.gov.uk/x-fmt/367) |
| 2.0 | September 1989 | extra data and a signature at the end: [fmt/402](https://pronom.nationalarchives.gov.uk/fmt/402) |

The kinds `.icb`, `.vda` and `.vst` are described below.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| deark | decodes the picture |
| netpbm tgatoppm | reads; `pamtotga` writes |
| GDAL | reads |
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
- [Libtga](http://tgalib.sourceforge.net/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- Truevision TGA File Format Specification, Version 2.0: [PostScript](https://web.archive.org/web/20130603182112/http://googlesites.inequation.org/tgautilities) (archived copy) · [PDF](https://web.archive.org/web/20130206052029/http://www.dca.fee.unicamp.br/~martino/disciplinas/ea978/tgaffs.pdf) (archived copy) · [HTML](http://www.ludorg.net/amnesia/TGA_File_Format_Spec.html)
- [Information extracted by Martin Reddy from Appendix C of the Truevision Technical Guide](http://www.martinreddy.net/gfx/2d/TGA.txt)
- [Another copy of the file](http://www.textfiles.com/programming/FORMATS/targafor.pro)
- [Picture format docs (of a number of formats including this one)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)

### More links

- [Wikipedia](https://en.wikipedia.org/wiki/Truevision_TGA)
- [TGA File Format Summary](https://www.fileformat.info/format/tga/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Creating TGA Image files](http://www.paulbourke.net/dataformats/tga/) By Paul Bourke, 1996.
- [TGA format chart](https://twitter.com/angealbertini/status/535565222652948480/photo/1)
- [TGA.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTGA%2FTGA.TXT) and [TGAFILE.PS](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTGA%2FTGAFILE.PS): Truevision's description, as text and as PostScript, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20130117085158/http://www.fileformat.info/format/tga/sample/index.htm> (archived copy)
- <https://web.archive.org/web/20151028094223/http://samples.libav.org/image-samples/TGA/> (archived copy)
- <http://links.uwaterloo.ca/Repository/TGA/>
- <http://downloads.oldschoolbg.com/cstrike/gfx/env/> (dead link, no archived copy found)
- <https://github.com/timfel/tombexcavator/tree/00fef5ed73a33009e497adfb85c271ac385676a4/data/TGA>
- [dexvert samples: tga](https://sembiance.com/fileFormatSamples/image/tga/)
- [UTC24.TGA](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTGA%2FUTC24.TGA), [CTC24.TGA](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTGA%2FCTC24.TGA), [UCM8.TGA](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTGA%2FUCM8.TGA), [MARBLES.TGA](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTGA%2FMARBLES.TGA), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [Lumena PIX/BPX](../l/lumena-pix-bpx.md): a variant
- [Nintendo DS texture in TGA or PIC (NNS_Tga, NNS_Pic)](../n/nintendo-ds-nns-tga.md): a TGA file with the texture of the console behind the picture

## Technical specification

What the ArchiveTeam wiki says:

### Format details

Files begin with an 18-byte fixed header, sometimes followed by other segments, followed by the pixel data. After the pixel data, there may be additional data elements referred to by an optional 26-byte file footer.

From the [notes on the Truevision guide](http://www.martinreddy.net/gfx/2d/TGA.txt) and [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/tga.c). Numbers are little-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 1 | length of the text after the header, 0 to 255 |
| 1 | 1 | 1 if there is a palette |
| 2 | 1 | kind: 0 no picture, 1 palette, 2 true colour, 3 grey; 9, 10 and 11 the same with run lengths; 32 and 33 palette with Huffman packing (rare) |
| 3 | 2 | number of the first colour in the stored palette |
| 5 | 2 | number of colours in it |
| 7 | 1 | bits per colour: 15, 16, 24 or 32 |
| 8 | 4 | x and y of the lower left corner |
| 12 | 4 | width and height |
| 16 | 1 | bits per pixel |
| 17 | 1 | bits 3-0: alpha bits in each pixel; bit 4: rows run from right to left; bit 5: the top row is first (0: the bottom row); bits 7-6: rows are interleaved, 1 two-way (even rows, then odd), 2 four-way |

- The text, the palette and the pixels follow in this order. The palette can be there for true colour as well and must then be skipped.
- Colours are stored as blue, green, red and alpha. With 15 or 16 bits they are one number: `ARRRRRGG GGGBBBBB`, low byte first.
- **Run lengths** count pixels, not bytes. A byte with bit 7 set is followed by one pixel, repeated (lower 7 bits) + 1 times. Without bit 7, that many + 1 plain pixels follow. Runs can go on from one row into the next.
- The footer has the place of the extension area and that of the developer area (4 bytes each, 0 if missing), then the 18 bytes of the signature.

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
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
