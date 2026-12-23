---
id: epoc-mbm
name: "EPOC MBM"
also_known_as: []
kinds: ["raster"]
extensions: ["mbm"]
mime_types: []
platforms: ["Psion"]
developers: ["Psion"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "EPOC MBM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# EPOC MBM

EPOC MBM (also known as MBM, Psion Series 5 bitmap, or Symbian Multibitmap) is a raster image file format associated with Psion's EPOC operating system, and its successor, Symbian (most notably used by Nokia phones). An MBM file can contain multiple images.

Images may be grayscale, palette color using a predefined palette, or (less commonly) direct RGB color. They may be uncompressed, or [RLE-compressed](https://fileformats.archiveteam.org/wiki/Run-length_encoding).

## How to recognise it

MBM files begin with (hex) bytes `37 00 00 10 42 00 00 10`.

There is an "exported MBM" format, which begins with `37 00 00 10 8a 00 00 10`. Aside from that, it seems to be identical to the main MBM format.

## Versions and variants

| Signature | Kind | Source |
|---|---|---|
| `37 00 00 10 42 00 00 10` | normal | TrID, ArchiveTeam wiki |
| `37 00 00 10 8A 00 00 10` | "exported" | TrID, ArchiveTeam wiki |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: normal and exported files |
| [Psiconv](http://software.frodo.looijaard.name/psiconv/) | decodes the picture; must be built with ImageMagick |
| PNGCrushCS (C#) | decodes the picture; gives no source for its layout |
| XnView | named in its format list, depth unknown |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Format info from Psiconv](http://software.frodo.looijaard.name/psiconv/formats/MBM_File.html)
- [Epoc32 File formats](http://www.koeniglich.de/epoc32_fileformats.txt)
- [The MBM file format](https://web.archive.org/web/20080518193347/http://www.newlc.com/article.php3?id_article=59) (from archive.org)

### More links

- [MBM](https://en.wikipedia.org/wiki/MBM_%28file_format%29)
- [EPOC](https://en.wikipedia.org/wiki/EPOC_%28operating_system%29)
- [Symbian](https://en.wikipedia.org/wiki/Symbian)
- [Creating EPOC MBM Picture Files](http://www.spencer.nildram.co.uk/5icons.htm)

## Samples

- [This Psion CD](http://cd.textfiles.com/psion/) contains many MBM files, for example at [.../GRAPHICS/DRA_0001/STEREOVU/](http://cd.textfiles.com/psion/disk1/GRAPHICS/DRA_0001/STEREOVU/)
- <http://cd.textfiles.com/psion/disk3/SPE_0003/WAL_0008/>
- <http://www.pscience5.net/colouricons.htm> - Many MBM files are in the ZIP files here (and in the ZIP files inside the ZIP files).
- [ColoredS5mboles.zip](http://www.pscience5.net/downloads/ColoredS5mboles.zip) → *.mbm ("exported MBM" format)
- [dexvert samples: epocMBM](https://sembiance.com/fileFormatSamples/archive/epocMBM/)

## Original software

None recorded yet.

## Related formats

- [EPOC Sketch](../e/epoc-sketch.md) (similar format)
- [EPOC AIF](../e/epoc-aif.md) (similar format)
- [Psion PIC](../p/psion-pic.md) (predecessor format)

## Technical specification

Little-endian. A file can hold several pictures. Pixels are shades of grey, indexes into a fixed palette, or direct colour, plain or run-length packed. See Psiconv's description for the layout.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/EPOC_MBM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EPOC_MBM), CC0
- [deark: `modules/epocimage.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/epocimage.c)
- <http://software.frodo.looijaard.name/psiconv/>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SymbianMbm`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SymbianMbm)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 374
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (EPOC/Symbian MultiBitMap)
