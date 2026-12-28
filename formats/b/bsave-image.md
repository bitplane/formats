---
id: bsave-image
name: "BSAVE Image"
also_known_as: ["BSAVE", "BLOAD", "BSV"]
kinds: ["raster"]
extensions: ["pic", "scn", "bsv", "cgx"]
mime_types: []
platforms: ["DOS", "Apple II", "MSX", "Commodore 8-bit"]
developers: ["Microsoft"]
first_released: "~1981"
date_basis: "estimate, with a sourced limit of <=1981"
registry_ids:
  just_solve: "BSAVE Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bsave"]
opened_by: "open tool"
status: researched
needs: []
---

# BSAVE Image

BSAVE Image (or BSAVED Image, BSAVE graphics, BSV, BLOAD format, etc.) is a loosely-defined family of raster and character-based graphics file formats, based on the behavior of the `BSAVE` and `BLOAD` commands in QuickBASIC and certain other implementations of the [BASIC](https://fileformats.archiveteam.org/wiki/BASIC) programming language. This article is mainly about the formats used by DOS/PC software.

The file consists of a header, followed by a raw dump of video memory (or something approximating that). The Wikipedia article seems to be the best source of information about it.

BSAVE Image files are not very portable. There are many varieties of them, and no reliable way to distinguish all of them.

## How to recognise it

A BSAVE file starts with the byte `0xfd`.

One issue to be aware of is that both BSAVE and compressed [MegaPaint BLD](../m/megapaint-bld.md) can start with `0xfd`, and can use the .bld extension.

Names other tools give it: `QuickBasic BSAVE binary data`.

## Versions and variants

deark tells these kinds apart. The file does not say which one it is.

| Kind | Size | Colours |
|---|---|---|
| CGA | 640 × 200 | 2 |
| CGA | 320 × 200 | 4 |
| CGA text mode | 160 × 100 | 16 |
| MCGA | 320 × 200 | 256 |
| with a longer header | any | 2, 4, 16 or 256 |
| text screen | in characters | 16 |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: the kind of picture often has to be named by the user, since the file does not say |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

Many DOS programs support BSAVE in some way.

## Documentation

- [deark: `bsave.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bsave.c), a reader for many kinds

### More links

- [BSAVE (bitmap format)](https://en.wikipedia.org/wiki/BSAVE_%28bitmap_format%29)
- [QuickBasic BSAVE Format](http://ffenc.blogspot.com/2008/04/quickbasic-bsave-format.html)
- [Pictor PC Paint File Format Summary](https://www.fileformat.info/format/pictor/egff.htm) from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats) - Has information about the [BSAVE format](../p/pcpaint-bsave.md) used by PC Paint

## Samples

- [Between Heaven and Hell Version II CD](http://cd.textfiles.com/bthevhell/) → [100/](http://cd.textfiles.com/bthevhell/100/){8, 21, 22, 92}, [200/](http://cd.textfiles.com/bthevhell/200/){109, 111, 112}, [300/](http://cd.textfiles.com/bthevhell/300/){218, 230, 265}, [400/](http://cd.textfiles.com/bthevhell/400/){349, 393}, [500/](http://cd.textfiles.com/bthevhell/500/){419, 431, 432} (some images are adult-oriented)
- <http://cd.textfiles.com/advheaven2/PUZZLES/DRCODE12/>
- <http://cd.textfiles.com/advheaven2/SOLITAIR/SP107/>
- <http://cd.textfiles.com/vgaspectrum/games/unzip/hurkle/>
- <http://cd.textfiles.com/advswgames/LASTHALF/> → *.PIX
- <http://cd.textfiles.com/hamradio/misc/mapr86/>
- <http://cd.textfiles.com/hamradio/misc/monalith/>
- [kd_lib1.zip](http://cd.textfiles.com/internetconnection/graphics/kd_lib1.zip)
- → *.ART
- [dexvert samples: bsave](https://sembiance.com/fileFormatSamples/image/bsave/)

## Original software

- [QuickBASIC 4.0](https://archive.org/details/quickbasic-4.0-dos), Microsoft, 1987, for DOS
- [IBM PC DOS 1.10](https://archive.org/details/ibm-pc-dos-1.10-scp-1982), 1982, the system of the first PCs
- [Apple DOS 3.3](https://archive.org/details/Apple_DOS_3.3_Master), the master disk, for the Apple II
- [MSX-DOS](https://archive.org/details/MSXDOS), Microsoft and ASCII, 1984, for MSX computers

None of them was opened for this page.

## Related formats

- [PCPaint BSAVE](../p/pcpaint-bsave.md)

## Technical specification

What the ArchiveTeam wiki says:

### Format details

BSAVE Image files (of the PC variety) begin with the byte `0xFD`. They may have a 7-byte header, or an 11-byte header that includes the width (measured in bits, not pixels) and height.

Low byte first: `FD`, the segment, the offset and the length of the data, 2 bytes each. The data begin at 7. In the longer header, the width is at 7, the height at 9, and the pixels begin at 11.

In deark, pictures for CGA have the even rows first, and the odd rows from 8,192 bytes on. With 4 colours, the width in pixels is half the number of bits. Pictures with 16 colours have four planes in each row, lowest bit first.

After the image data, there might or might not be a `0x1A` (Ctrl+Z) byte, and/or extra data or padding.

### Platform-specific images

Since BSAVE images are raw dumps of graphic data in memory, they are platform-specific and depend in format on how the graphics are stored (and on what header bytes are attached to binary files) on the particular platform on which they were created. Some of the platform-specific graphics are documented here:

- [Apple II graphics formats](https://fileformats.archiveteam.org/wiki/Apple_II_graphics_formats)
- [Atari graphics formats](https://fileformats.archiveteam.org/wiki/Atari_graphics_formats)
- [Commodore graphics formats](https://fileformats.archiveteam.org/wiki/Commodore_graphics_formats)
- [MSX BASIC graphics](../m/msx-basic-graphics.md) and [Graph Saurus](../g/graph-saurus.md)

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: BSAVE](https://en.wikipedia.org/wiki/BSAVE_%28bitmap_format%29) (the IBM PC of 1981 came with a BASIC that has the command; other computers had it before)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BSAVE_Image), CC0
- [deark: `modules/bsave.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bsave.c)
- [deark: `bsave.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bsave.c)
- [Wikipedia: BSAVE](https://en.wikipedia.org/wiki/BSAVE_%28bitmap_format%29)
