---
id: pcpaint-pic
name: "PCPaint PIC"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "clp"]
mime_types: []
platforms: ["DOS"]
developers: ["John Bridges, Microtex Industries"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "PCPaint PIC"
  pronom: ["x-fmt/170"]
  wikidata: ["Q105858850"]
  loc: []
  dexvert: ["pcPaint"]
opened_by: "open tool"
status: researched
needs: []
---

# PCPaint PIC

PCPaint PIC, also known as Pictor format, is an image format associated with the PCPaint family of raster image editing software for DOS. The software was originally developed by John Bridges and Douglas Wolfgram, and published by Mouse Systems and Microtex. The PCPaint family also includes PC Paint Plus and Pictor.

"PC Paint" (with a space) seems to be the most authoritative spelling, though "PCPaint" is perhaps more common.

The software has several native graphics formats. This article is focused on the format with the 0x34 0x12 signature, which we'll call "PIC", though other formats also use the .pic filename extension. This article also covers the software in general.

A PIC file usually contains a raster image, but text modes (character graphics) are also possible.

There are separate articles for some formats:
- [PCPaint CLP](../p/pcpaint-clp.md)
- BSAVE (uncompressed): Refer to [PCPaint BSAVE](../p/pcpaint-bsave.md).
- Compressed BSAVE: Refer to [PCPaint BSAVE](../p/pcpaint-bsave.md).

## How to recognise it

Files begin with signature bytes `0x34 0x12`.

Except possibly for the obscure "old format", the byte at offset 11 is `0xff`.

Names other tools give it: `PC Paint/Pictor bitmap`, `PC Paint Bitmap`, `piped pictor sequence (pictor_pipe)`, `PC Paint :pic:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| PCPaint 1.0, 1.5 | 1984 | not this format: BSAVE files, see [PCPaint BSAVE](../p/pcpaint-bsave.md) | [Format description by Microtex, 9 February 1988](http://netghost.narod.ru/gff/vendspec/pictor/pictor.txt) |
| PCPaint 2.0 | October 1985 | this format; 16-colour pictures stored as one plane of 4 bits | same |
| Pictor 3.0 | not found | 16-colour pictures stored as separate planes | same |

The Encyclopedia of Graphics File Formats describes an earlier version of the header without video mode and palette fields. The makers' own description, which says it covers everything from PCPaint 2.0 to Pictor 3.1, does not mention one.

PRONOM: [x-fmt/170](https://pronom.nationalarchives.gov.uk/x-fmt/170), PC Paint Bitmap.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | reads |
| wuimg | reads |
| deark | reads most files of 8 bits or fewer, and text screens; some files rely on a palette that is not in the file |
| XnView | named in its format list, depth unknown |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- PCPaint family
  - [PCPaint 3.1](https://www.shdon.com/software/pcpaint)
  - [PC Paint 1.00A, at WinWorld](https://winworldpc.com/product/pc-paint/100a)
  - [PC Paint 2.x, at WinWorld](https://winworldpc.com/product/pc-paint/2x)
  - [PC Paint 3.x, at WinWorld](https://winworldpc.com/product/pc-paint/3x)
  - [Varous versions at old-dos.ru](http://old-dos.ru/index.php?page=files&mode=files&do=show&id=6) - Has 1.00A & 2.01
  - [Pictor (v3.1b?)](http://cd.textfiles.com/nightowl/carrs/024A/PICTOR.ZIP)
  - [GRASP-four v0.10β](http://cd.textfiles.com/californiacollect/his030/graspedt.zip) - Includes Pictor (no clear version number)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [Pictor PC Paint File Format Summary](https://www.fileformat.info/format/pictor/egff.htm) from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [PCPAINT/Pictor description](http://netghost.narod.ru/gff/vendspec/pictor/pictor.txt) by John Bridges himself
- [Picture format docs (of a number of formats including this one)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)

### More links

- [PICtor PIC image format](https://en.wikipedia.org/wiki/PICtor_PIC_image_format)
- [PCPaint](https://en.wikipedia.org/wiki/PCPaint)
- [PICTOR.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPICTOR%2FPICTOR.TXT): description by Paul Mace Software, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20151028020036/http://samples.libav.org/image-samples/pictor/> (archived copy)
- [PCPaint31-Installed.zip](https://www.shdon.com/files/PCPaint31-Installed.zip) → *.PIC
- <http://cd.textfiles.com/carousel344/003/> ...: See the [index](http://cd.textfiles.com/carousel344/023/023.CAT) for "GRASP PICTURE" files.
- One place to find PIC files is inside of [GRASP GL](https://fileformats.archiveteam.org/wiki/GRASP_GL) container files. (But be warned that such PIC files cannot always stand alone, as they may be scripted to use a palette not contained in that PIC file.)
  - [v7vga.gl](http://cd.textfiles.com/vgaspectrum/animate/gl/v7vga.gl) → wsscreen.pic - Example of a text mode PIC
- [dexvert samples: pcPaint](https://sembiance.com/fileFormatSamples/image/pcPaint/)

## Original software

None recorded yet.

## Related formats

- [GRASP GL](https://fileformats.archiveteam.org/wiki/GRASP_GL)
- [PCPaint BSAVE](../p/pcpaint-bsave.md)
- [PCPaint CLP](../p/pcpaint-clp.md)

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0x1234 |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 2 | x position |
| 8 | 2 | y position |
| 10 | 1 | lower 4 bits: bits per pixel in one plane; upper 4: planes - 1 |
| 11 | 1 | `FF` |
| 12 | 1 | a letter for the video mode |
| 13 | 2 | kind of palette |
| 15 | 2 | length of the palette |
| 17 | | the palette |
| | 2 | number of packed blocks, or 0 if the pixels are plain |

Kinds of palette: 0 none, 1 number and border colour of a CGA palette, 2 numbers of the 16 standard colours, 3 numbers of the 64 EGA colours, 4 and 5 red, green and blue from 0 to 63.

A packed block starts with its length including these 5 bytes (2 bytes), its unpacked length (2) and its marker (1). A byte that isn't the marker stands for itself. After the marker come a count and the value to repeat. If the count is 0, a 2-byte count follows it, then the value. Nothing is added to the counts.

Rows are stored from the bottom up, each filled up to whole bytes, and planes one after another, the lowest first. ([deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcpaint.c))

What the ArchiveTeam wiki says:

### Disambiguation

Be aware that there are about four different formats that could be known as "PCPaint PIC". This article and related articles attempt to explain the situation.

Not to be confused with the PC Paintbrush family of software, and the associated [PCX](../p/pcx.md) format.

### Format details

For most PIC files, the byte at offset 11 (named "emark" or "PaletteFlag") has value `0xff`. The header consists of 19 or more bytes, of which the first 17 have a fixed layout. At offset 17 is a variable-length "extra data" field, which if present usually contains the palette, or information about the palette. If the last two bytes of the header (after the "extra data") are 0, the image is uncompressed; otherwise it is compressed with [run-length encoding](https://fileformats.archiveteam.org/wiki/run-length_encoding).

Some files with an extension of .clp use the PIC format described in this article, and some use a different ["clipping" format](../p/pcpaint-clp.md).

Images in PIC files can be stored in a variety of ways, and it is somewhat challenging to decode all of them.

#### Old format

There might be an "old" PIC format, which starts with `0x34 0x12` but does not have `0xff` at offset 11. It is mentioned in the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats) ("If the Marker field value is not FFh..."), and is possibly written by [Iconvert](https://fileformats.archiveteam.org/wiki/Iconvert). But it's vanishingly rare at best, and it's not clear what version of PC Paint it would be associated with.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCPaint_PIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCPaint_PIC), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/pcPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcPaint.js)
- [deark: `modules/pcpaint.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcpaint.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 316
- [Format description by Microtex, 9 February 1988](http://netghost.narod.ru/gff/vendspec/pictor/pictor.txt)
- [Encyclopedia of Graphics File Formats: Pictor](https://www.fileformat.info/format/pictor/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
