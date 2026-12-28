---
id: pcx
name: "PCX"
also_known_as: []
kinds: ["raster"]
extensions: ["pcx", "pcc"]
mime_types: ["image/vnd.zbrush.pcx", "image/x-pcx"]
platforms: ["DOS"]
developers: ["ZSoft"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "PCX"
  pronom: ["fmt/86", "fmt/87", "fmt/88", "fmt/89", "fmt/90"]
  wikidata: ["Q535473"]
  loc: []
  dexvert: ["pcx"]
opened_by: "library"
status: researched
needs: []
---

# PCX

PCX is the native image format of the DOS-based program PC Paintbrush from ZSoft Corporation.

## How to recognise it

The first byte of a PCX file is `0x0a`. The second byte (the version number) is 0, 2, 3, 4, or 5. The third byte (the encoding) is 1 or (rarely) 0.

Names other tools give it: `PCX bitmap`, `piped pcx sequence (pcx_pipe)`, `Zsoft Paintbrush :pcx:`, `image/vnd.zbrush.pcx`, `deark: pcx (PCX)`.

## Versions and variants

| Version byte | Program | What changed | PRONOM |
|---|---|---|---|
| 0 | PC Paintbrush 2.5 | fixed EGA colours | [fmt/86](https://pronom.nationalarchives.gov.uk/fmt/86) |
| 2 | PC Paintbrush 2.8 | palette in the header | [fmt/87](https://pronom.nationalarchives.gov.uk/fmt/87) |
| 3 | PC Paintbrush 2.8 | no palette | [fmt/88](https://pronom.nationalarchives.gov.uk/fmt/88) |
| 4 | PC Paintbrush for Windows | not stated | [fmt/89](https://pronom.nationalarchives.gov.uk/fmt/89) |
| 5 | PC Paintbrush 3.0 | 256-colour palette at the end of the file; 24-bit colour | [fmt/90](https://pronom.nationalarchives.gov.uk/fmt/90) |

From [ZSoft's manual](https://www.martinreddy.net/gfx/2d/PCX.txt) of 1988, with version 4 and 24-bit colour from [Wikipedia](https://en.wikipedia.org/wiki/PCX). [DCX](../d/dcx.md) is a container for several PCX pictures.

The Apogee game Secret Agent keeps its full-screen pictures (320x200, 16 colours) as PCX files with the endings `.apo`, `.crd`, `.end` and `.ttl`. Crystal Caves does the same with `.apg`, `.cdt`, `.end` and `.ttl`.

Two colouring programs for children hide PCX pictures behind other endings. [Sunday School Colors 3.7](https://archive.org/details/SUNDAY_201709) (1993) uses `.pic`. The 4 pictures in it have 640 x 350 pixels in 16 colours. [Bert's Dinosaurs](https://archive.org/details/BertsDinosaurs) uses `.ibg` for a picture that starts at column 80 and has 560 x 480 pixels in 16 colours.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-extras | reads |
| deark | decodes the picture |
| netpbm pcxtoppm | decodes the picture |
| ffmpeg | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| tkimgConvert | separate converter |
| gameextractor | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [IrfanView](https://www.irfanview.com/) (may require PlugIns package)
- [abydos](http://snisurset.net/code/abydos/)
- [Applications for Windows 1.x and 2.x](http://toastytech.com/guis/win1x2x.html) ("For historical preservation")
  - [{PC Paintbrush for Windows} v1.05](http://toastytech.com/guis/PC%20Paintbrush%20for%20Windows%201.05%20(3.5).zip) (for Windows 1.x and 2.x)
  - [{PC Paintbrush Plus for Windows} v1.22](https://web.archive.org/web/20131117173259/http://toastytech.com/guis/pbrushwin122.zip) (archived copy) (for Windows 2.x)
- [PCXHDR.EXE tool for viewing PCX headers](https://archive.org/details/art-bonus-pack)

## Documentation

- [ZSoft Technical Reference Manual, Revision 5](https://web.archive.org/web/20151028182714/http://www.fileformat.info/format/pcx/spec/a10e75307b3a4cc49c3bbe6db4c41fa2/view.htm) (archived copy)
- [ZSoft Technical Reference Manual](https://www.martinreddy.net/gfx/2d/PCX.txt)
  - [PCX excerpt from the above document](http://www.textfiles.com/programming/FORMATS/pcx.txt)
- [Picture format docs (of a number of formats including PCX)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)
- [PCX Format](https://moddingwiki.shikadi.net/wiki/PCX_Format), from the DOS Game Modding Wiki
- [Dr. Dobb's: PCX Graphics](https://web.archive.org/web/20151028182715/http://www.drdobbs.com/pcx-graphics/184402396) (archived copy)
- [PCX graphics files explained](https://www.fysnet.net/pcxfile.htm)

### More links

- [PCX File Format Summary](https://www.fileformat.info/format/pcx/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [PCX](https://en.wikipedia.org/wiki/PCX)
- [PC Paintbrush](https://en.wikipedia.org/wiki/PC_Paintbrush)
- [Microsoft Paint](https://en.wikipedia.org/wiki/Microsoft_Paint)
- [PC Paintbrush 3.10](https://danielslegacycomputercollections.com/ssg-dos-pc-paintbrush-310.html), from Daniel's Legacy Computer Collections
- [Microsoft Paintbrush 2.0](https://danielslegacycomputercollections.com/ssg-dos-microsoft-paintbrush-20.html), from Daniel's Legacy Computer Collections
- [BetaArchive forum post about PC Paintbrush and PCX](https://www.betaarchive.com/forum/viewtopic.php?t=29671)
- [PC Paintbrush manual](https://archive.org/details/bitsavers_mindsetPCP_4931746)
- [The PCX File Format: Very Old and Somewhat Gray](https://web.archive.org/web/20160829155245/http://theohupkens.nl/English/PCX.htm) (archived copy)
- [PCX.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPCX%2FPCX.TXT): ZSoft's Technical Reference Manual, 1991, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [PCXDECOD.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FPCX%2FPCXDECOD.C) and [PCXENCOD.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FPCX%2FPCXENCOD.C): code in C, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://samples.ffmpeg.org/image-samples/pcx/>
- <http://cd.textfiles.com/clipart1996/> ...
- <https://samples.ffmpeg.org/image-samples/pcx/cga/> - Examples of (bits=2, planes=1)
- <http://cd.textfiles.com/hof91/icondemo/animals.pcx> - Example of (bits=1, planes=3, version=3)
- <http://cd.textfiles.com/hof91/icondemo/shuttle1.pcx> - Example of (bits=1, planes=4, version=3)
- <https://archive.org/details/IM_5_96> (dead link, no archived copy found) → WIN/HOME/ITDEMO.ZIP (most .PCX files) - Example of (bits=4, planes=1)
- [dexvert samples: pcx](https://sembiance.com/fileFormatSamples/image/pcx/)
- [MARBLES.PCX](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPCX%2FMARBLES.PCX), [GMARBLES.PCX](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPCX%2FGMARBLES.PCX), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [DCX](../d/dcx.md)
- [Word for DOS screen capture](../w/word-for-dos-screen-capture.md)
- [PCX Library](https://fileformats.archiveteam.org/wiki/PCX_Library)
- [MIF (MAXpaint)](../m/mif-maxpaint.md)
- [BMG (Bert's Coloring Programs)](../b/bmg-bert-s-coloring-programs.md)
- [VGAPaint 386 PCX Self-Extracting Picture](../v/vgapaint-386-pcx-self-extracting-picture.md)

## Technical specification

From ZSoft's manual and deark's source. Little-endian. A 128-byte header, then the pixels from the top row down, then sometimes a palette.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 1 | 10 |
| 1 | 1 | version |
| 2 | 1 | 1 for packed pixels, 0 for plain ones |
| 3 | 1 | bits per pixel in each plane |
| 4 | 8 | four numbers of 2 bytes: left, top, right and bottom. The right and bottom edges belong to the picture, so the width is right - left + 1 and the height is bottom - top + 1 |
| 12 | 4 | horizontal and vertical resolution, not reliable |
| 16 | 48 | 16 colours of 3 bytes each: red, green, blue, from 0 to 255 |
| 64 | 1 | not used |
| 65 | 1 | number of planes |
| 66 | 2 | bytes in a row of one plane, always even |
| 68 | 2 | 1 for colour or black and white, 2 for grey |
| 70 | 58 | empty; in version 5 it can start with the width and height of the screen, 2 bytes each |

- **Rows.** Each row holds its planes one after another: with three or four planes of 8 bits red, green, blue and then alpha; with planes of 1 bit the first plane is the lowest bit of the colour number (value 1). The highest bit of a byte is the leftmost pixel. Bytes to the right of the picture's width are ignored.
- **Packing.** A byte with its top two bits set is a run: the other six bits are the count (nothing is added to it), and the next byte is repeated that many times. Any other byte stands for itself, so a single value of 192 or more is written as a run of 1. A run can go on from one plane into the next, but by the manual not from one row into the next.
- **256 colours.** The palette is the last 769 bytes of the file: the value 12, then 256 colours of 3 bytes, red, green, blue, from 0 to 255. It is only there in version 5.
- **4 colours (CGA).** The first 4 bits of byte 16 are the background colour, 0 to 15. The first 3 bits of byte 19 choose the other three colours; from the highest bit down they are colour burst (1 for monochrome), palette (0 yellow, 1 white) and brightness (1 for bright).
- **Version 3** has no palette of its own; the 16 usual colours of the PC are used.

What the ArchiveTeam wiki says:

### Discussion

PCX was for a time (especially the late 1980s) a very popular image format among users of IBM PC compatibles and the PC/MS-DOS operating system. Much clip art was distributed in this format. However, it was tied closely to platform-specific attributes such as the particular graphic modes available in early PCs, and later lost ground to more platform-independent graphic formats like [GIF](../g/gif.md), [JPEG](../j/jpeg.md), and [PNG](../p/png.md).

PC Paintbrush was licensed to Microsoft, and it evolved into the Paint/Paintbrush application included with Windows. The versions for Windows 3.0 through Windows 95 support PCX format. There was also a product named Microsoft Paintbrush 2.0.

It's not clear what PCX stands for, if anything. Some non-authoritative sources claim "PiCture eXchange", others "Personal Computer eXchange".

### Format details

A PCX file consists of a 128-byte fixed header (48 bytes of which may be used for a palette), followed by the pixel data, followed in some cases by a 769-byte palette segment.

A number of different PCX specifications can be found on the internet, but unfortunately, they tend to be incomplete, and ambiguous about certain details. Part of this may be the fault of the PCX format. PC Paintbrush itself reportedly may interpret the same file differently, depending on the version of the software, and the graphics mode being used.

The variety of a given PCX file is determined primarily by the combination of the bits per pixel per plane field at offset 3, and the number of planes field at offset 65. The following varieties of PCX seem to be common and well-supported:
- bits=1, planes=1: Bi-level, black and white (other colors may be possible, but are not well-supported)
- bits=1, planes=4, version≠3: 16-color, using the palette contained in the header
- bits=8, planes=1: 256-color, using the palette at the end of the file
- bits=8, planes=3: 24-bit truecolor

Unfortunately, there are many other varieties that are not necessarily so portable.

#### Compression

The PCX specifications require that all PCX image data be compressed with a form of [run-length encoding](https://fileformats.archiveteam.org/wiki/run-length_encoding), indicated by the encoding field having the value 1. However, modern graphics software often supports uncompressed PCX, in which the encoding field is 0. You can use [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) to create such files, if you explicitly disable compression.

#### Transparency

We haven't located any PCX specification that mentions transparency, yet some modern graphics software supports 32-bit RGBA format (bits=8, planes=4). [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) will readily create such files.

The Wikipedia article also suggests a 16-bit RGBA format (bits=4, planes=4).

#### Resolution

The PCX header has X- and Y-"resolution" fields (at offset 12), which you might think would help to display PCX images at the correct aspect ratio. Unfortunately, these fields are not reliable. If not set to zero, they might contain any of the following:
- The dots per inch
- The pixel dimensions of the target screen mode
- The pixel dimensions of the image itself
- An obsolete copy of one of the above things.

Some PCX encoders use a separate field, at offset 70, for the pixel dimensions of the target screen mode. However, some PCX files have other data or garbage there.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PCX>. PRONOM gives the same year; the ArchiveTeam wiki says about 1984
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCX), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 565
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/pcx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 507
- <https://www.martinreddy.net/gfx/2d/PCX.txt>
- [Secret Agent](https://moddingwiki.shikadi.net/wiki/Secret_Agent) and [Crystal Caves](https://moddingwiki.shikadi.net/wiki/Crystal_Caves), ModdingWiki.
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
