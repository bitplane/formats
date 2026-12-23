---
id: gem-raster
name: "GEM Raster"
also_known_as: []
kinds: ["raster"]
extensions: ["img", "ximg", "timg"]
mime_types: []
platforms: ["Atari ST, DOS"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "GEM Raster"
  pronom: ["x-fmt/159"]
  wikidata: []
  loc: []
  dexvert: ["gem"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# GEM Raster

GEM Raster (or GEM VDI Bit Image, GEM Bit Image, GEM Image, GEM Bitmap, IMG) is an image file format originally associated with the GEM operating environment by Digital Research. It was used by GEM Paint and Ventura Publisher, and by a variety of Atari ST software.

The format of bi-level images is well standardized, but the specification is ambiguous as to the format of color images. As a result, there are several incompatible flavors of color GEM raster images, some of which have their own names, such as XIMG (Extended GEM Bit Image), TIMG (TrueColor IMG), STTT, and Hyperpaint.

## How to recognise it

Files begin with two bytes indicating the (big-endian) file version number. The version number is usually 1 (`0x00 0x01`), but some XIMG files have a version number of 2, and version number 3 has also been used.

The next two bytes indicate the size of the header, in 2-byte words. For example, a value of 8 means the header is 16 bytes, measured from the beginning of the file.

The header size is at least 8 words, but extended versions of the format have a larger header.

XIMG files have the ASCII signature "`XIMG`" at byte offset 16.

Names other tools give it: `GEM bitmap`, `GEM HYPERPAINT Image data`, `GEM Image data`, `Extended GEM bitmap`, `Digital Research GEM VDI bitmap`, `piped gem sequence (gem_pipe)`, `deark: gemraster`, `GEM Paint :gem:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| GEM Image | not given | [x-fmt/159](https://pronom.nationalarchives.gov.uk/x-fmt/159) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| netpbm gemtopnm | decodes the picture |
| ffmpeg | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pbmtogem, gemtopnm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [deark](https://entropymine.com/deark/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- <http://www.fileformat.info/format/gemraster/spec/index.htm>
- [GEM VDI Reference Guide (v2.0)](http://bitsavers.informatik.uni-stuttgart.de/pdf/digitalResearch/gem/Programmers_Toolkit/5074-2023_GEM_Virtual_Device_Interface_Reference_Guide_2.0_Jun86.pdf), Appendix G
- [GEM/3 Programmer's Toolkit, Release 3.1 Supplement](http://bitsavers.informatik.uni-stuttgart.de/pdf/digitalResearch/gem/Programmers_Toolkit/5149-2374-001_GEM3_Programmers_Toolkit_Version_3.1_Supplement_1989.pdf), sec. 9 p. 22
- [Format of GEM bitmap](http://www.seasip.info/Gem/ff_img.html)
- [Understanding color IMGs](https://temlib.org/AtariForumWiki/index.php/IMG_file)

### More links

- [GEM Raster File Format Summary](https://www.fileformat.info/format/gemraster/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- <http://www.fileformat.info/format/gemraster/sample/index.htm>
- <http://cd.textfiles.com/clipart1996/BUSI/OTHER/>
- <http://cd.textfiles.com/clipart1996/TYPE/OTHER/>
- <http://cd.textfiles.com/fantaziasampler/CLIPART/IMG/>
- <http://cd.textfiles.com/crawlycrypt2/crm_demo/images16/> (XIMG)
- <http://sylvana.net/1stguide/snaps/> (Version 3 files)
- [dexvert samples: gem](https://sembiance.com/fileFormatSamples/image/gem/)

## Original software

None recorded yet.

## Related formats

- [GEM bitmap font](https://fileformats.archiveteam.org/wiki/GEM_bitmap_font)
- [GEM VDI Metafile](../g/gem-vdi-metafile.md)

## Technical specification

Not written yet.

## Open questions and notes

- the plugin accepts only headers of exactly 8 words, so XIMG and STTT files with longer headers are not taken by content

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GEM_Raster>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GEM_Raster), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 269
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 118
- `sources/p3/plug/pillow-netpbm` (survey file; public link needed) (format.py)
