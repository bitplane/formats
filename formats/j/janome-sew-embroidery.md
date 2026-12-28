---
id: janome-sew-embroidery
name: "Janome SEW embroidery"
also_known_as: ["SEW", "Janome (New Home) Sewing Machine stitch"]
kinds: ["vector"]
extensions: ["sew"]
mime_types: []
platforms: []
developers: ["Janome"]
first_released: "<=1999"
date_basis: "sourced limit: the oldest list found that names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Janome SEW embroidery

A pattern for older Janome, New Home, Elna and Kenmore home machines, from the years before [JEF](../j/janome-jef-embroidery.md). It has thread numbers, small pictures in black and white and the stitches, each at a fixed place.

## How to recognise it

There is no mark. The first two bytes are the number of colours, 1 to 12, and the numbers of the threads follow. In every sample the bytes at 74 are `06 20`, the size of the first picture. The stitches start at byte 7544 (hex 1D78), so the file is longer than that.

## Versions and variants

None recorded. Programs differ in what they fill in; see below.

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) (Python) | reads and writes, without the pictures; pyembroidery reads |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads. It has a writer too, but that one starts like a JEF and doesn't fit its own reader |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it for Elna, Janome, New Home and Kenmore |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by Janome was found.

- [KDE: SEW format](https://community.kde.org/index.php?title=Projects/Liberty/File_Formats/Janome_Embroidery_Format&oldid=108225): the only source for the pictures
- [embroidery-ksy: `janome_sew`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/janome_sew/README.md): checked against 15 files of three programs

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 15 files
- [Janome projects for Scan-n-Sew PC](https://archive.org/details/janome-scan-n-sew-pc-projects), 1998 to 2001, at the Internet Archive; no licence stated

## Original software

- [Janome Customizer 2000](https://archive.org/details/c-2-k-11) of 1999, at the Internet Archive

## Related formats

- [Janome JEF](../j/janome-jef-embroidery.md): the later format
- [Brother BAS sewing data](../b/brother-bas-sew.md): another format with the same ending

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of colours, at most 12 |
| 2 | 12 × 2 | thread numbers, filled up with 0 |
| 26 | 12 × 2 | not known: 7, 8, 0 or 255, the same for all colours |
| 50 | 12 × 2 | stitches in each colour, less a few; 0 in some files |
| 74 | 194 | picture, 48 × 32 |
| 268 | 12 × 68 | one picture of 24 × 22 for each colour |
| 1084 | 386 | picture, 64 × 48 |
| 1470 | 12 × 386 | one picture of 64 × 48 for each colour |
| 6102 | to 7543 | one more picture, of varying size: the outline and the centre |
| 7544 | | stitches |

A picture starts with its width in bytes and its height in rows, one byte each. Then come the rows from the top, with one bit for each dot, the highest bit on the left. The places are from KDE's notes; the sizes add up to them. Wilcom leaves the pictures empty.

The stitches are those of [JEF](../j/janome-jef-embroidery.md#stitches): 2 signed bytes in tenths of a millimetre, `80 01` for the next thread, `80 02` for a move and `80 10` for the end. Readers also take `80 04` as a move. Wings My Editor writes no end, so a reader must stop at the end of the file as well.

### Thread colours

KDE's notes take the numbers to be those of JEF. pystitch has [a list of its own](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/EmbThreadSew.py) for SEW, with 78 colours. Up to 67 it has the order of its JEF list, with other shades; a few names in it are out of place, such as "Ocean Blue" for a yellow.

## Open questions and notes

- A file with 13 colours in the sample set writes its last number over the start of the next table.
- pystitch reads on after `80 10`, and has a [fault with files from Customizer 2000](https://github.com/EmbroidePy/pyembroidery/issues/179).
- In libembroidery a stitch of 127 steps is taken as a move, and so is the one after it.
- Embird gives these limits: 12 changes of thread, 125 × 90 mm, 78 colours.

## Sources

- Date: <http://web.archive.org/web/20070622143700/http://www.achatina.de:80/sewing/help/exxxhelp/EXXXHELP.HTM> (help of the converter eXXXterminator 2.5, February 1999, has "SEW - Janome"); [Janome Customizer 2000](https://archive.org/details/c-2-k-11) is of 1999
- [KDE: SEW format](https://community.kde.org/index.php?title=Projects/Liberty/File_Formats/Janome_Embroidery_Format&oldid=108225)
- [embroidery-ksy: `janome_sew`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/janome_sew/README.md)
- [pystitch: `SewReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/SewReader.py), [`SewWriter.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/SewWriter.py) and [`EmbThreadSew.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/EmbThreadSew.py)
- [libembroidery: `format-sew.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-sew.c)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm); [limits](https://www.embird.net/manual/0300formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [TrID: definitions, S](https://mark0.net/soft-trid-deflist-s.html): "Janome (New Home) Sewing Machine stitch"
