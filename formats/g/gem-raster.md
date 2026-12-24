---
id: gem-raster
name: "GEM Raster"
also_known_as: []
kinds: ["raster"]
extensions: ["img", "ximg", "timg"]
mime_types: []
platforms: ["Atari ST", "DOS"]
developers: ["Digital Research"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "GEM Raster"
  pronom: ["x-fmt/159"]
  wikidata: []
  loc: []
  dexvert: ["gem"]
opened_by: "library"
status: researched
needs: []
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

| Kind | How to tell | Source |
|---|---|---|
| standard | header of 8 words, 1 bit per pixel | Atari Forum Wiki |
| NOSIG | palette in the header, after `00 80` | Atari Forum Wiki |
| HyperPaint | palette in the header | Atari Forum Wiki |
| XIMG | `XIMG` in the header | Atari Forum Wiki |
| STTT | `STTT` in the header | Atari Forum Wiki |
| TIMG | true colour | ArchiveTeam wiki |

PRONOM: [x-fmt/159](https://pronom.nationalarchives.gov.uk/x-fmt/159).

## What opens it

| Program | What it does |
|---|---|
| Netpbm `gemtopnm`, `pbmtogem` | reads and writes |
| ffmpeg | decodes the picture |
| deark | decodes the picture |
| RECOIL | decodes the picture |
| abydos | listed by the ArchiveTeam wiki |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| Konvertor | listed by the ArchiveTeam wiki |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- <http://www.fileformat.info/format/gemraster/spec/index.htm>
- [GEM VDI Reference Guide (v2.0)](http://bitsavers.informatik.uni-stuttgart.de/pdf/digitalResearch/gem/Programmers_Toolkit/5074-2023_GEM_Virtual_Device_Interface_Reference_Guide_2.0_Jun86.pdf), Appendix G
- [GEM/3 Programmer's Toolkit, Release 3.1 Supplement](http://bitsavers.informatik.uni-stuttgart.de/pdf/digitalResearch/gem/Programmers_Toolkit/5149-2374-001_GEM3_Programmers_Toolkit_Version_3.1_Supplement_1989.pdf), sec. 9 p. 22
- [Format of GEM bitmap](http://www.seasip.info/Gem/ff_img.html)
- [Understanding color IMGs](https://temlib.org/AtariForumWiki/index.php/IMG_file)

### More links

- [GEM Raster File Format Summary](https://www.fileformat.info/format/gemraster/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Atari-Forum Wiki: GEM Bit Image](https://temlib.org/AtariForumWiki/index.php/GEM_Bit_Image_file_format): the header and the packing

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

Big-endian. The header has a version, its own length, the number of bitplanes, the length of a pattern, the size of a pixel, and the width and height. Each line is packed by itself, with codes for runs of black or white, for repeated patterns, for bytes stored as they are, and for lines that repeat. In colour files, the palette is a part of the header.

The header, by the Atari-Forum Wiki. All fields have 2 bytes, high byte first.

| Offset | Meaning |
|---|---|
| 0 | version, 1 |
| 2 | length of the header in 2-byte words, usually 8 |
| 4 | number of bitplanes |
| 6 | pattern length in bytes, 1 to 8, usually 2 |
| 8 | width of a pixel in thousandths of a millimetre |
| 10 | height of a pixel, in the same unit |
| 12 | width in pixels |
| 14 | height in rows |

A row is filled up to a whole byte. In a colour file each row has its planes one after another, beginning with plane 0. The packing begins again for every plane of a row:

| First byte | Meaning |
|---|---|
| 0, then n above 0 | n times the pattern that follows; it is as long as the header says |
| 0, 0, `FF`, n | at the start of a row: the row that follows is used n times |
| `80`, n | n bytes follow as they are; RECOIL takes n = 0 as 256 |
| 1 to `7F` | that many bytes of 0 (white) |
| `81` to `FF` | (value − `80`) bytes of `FF` (black) |

RECOIL also knows 0, 0, n with n not `FF` inside a row: the next n + 1 bytes keep the value of the row above.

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
- [Atari Forum Wiki: IMG file](https://temlib.org/AtariForumWiki/index.php/IMG_file)
- [GEM VDI Reference Guide (v2.0)](http://bitsavers.informatik.uni-stuttgart.de/pdf/digitalResearch/gem/Programmers_Toolkit/5074-2023_GEM_Virtual_Device_Interface_Reference_Guide_2.0_Jun86.pdf)
- [GEM/3 Programmer's Toolkit, Release 3.1 Supplement](http://bitsavers.informatik.uni-stuttgart.de/pdf/digitalResearch/gem/Programmers_Toolkit/5149-2374-001_GEM3_Programmers_Toolkit_Version_3.1_Supplement_1989.pdf)
- [Format of GEM bitmap](http://www.seasip.info/Gem/ff_img.html)
- [GEM Raster File Format Summary](https://www.fileformat.info/format/gemraster/egff.htm)
- [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Atari-Forum Wiki: GEM Bit Image](https://temlib.org/AtariForumWiki/index.php/GEM_Bit_Image_file_format)
