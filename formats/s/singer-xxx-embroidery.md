---
id: singer-xxx-embroidery
name: "Singer XXX embroidery"
also_known_as: ["XXX", "Compucon/Singer PSW Embroidery Design File"]
kinds: ["vector"]
extensions: ["xxx"]
mime_types: []
platforms: []
developers: ["Singer", "Compucon"]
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

# Singer XXX embroidery

A pattern for Singer's embroidery machines, first the Quantum XL-1000 and its successors, then the Futura. It has the stitches, and the colours of up to 22 threads as red, green and blue. Embird's list gives it to "Singer XL, Compucon".

## How to recognise it

There is no mark that every program writes. The stitches start at byte 256. A command there begins with `7F`, and behind the last command (`7F 7F` or `7F 18`, with 2 more bytes) come 96 bytes of colours. [TrID](https://mark0.net/soft-trid-deflist-x.html)'s pattern wants the text `XXX` at byte 182. A header like that is also in pystitch's writer, unused; the files that embroidery-ksy looked at don't have it, so TrID misses them.

## Versions and variants

None are named. The programs fill in different parts; see below.

Singer's older ending is `.psw`. Its [guide to conversion software](https://www.allbrands.com/misc_files/pdfs/Conversion_Sftwr_User_Guide.pdf) for the XL-6000 names "psw or xxx" as files to load, and Professional Sew-Ware, or PSW, was Singer's [design program for Windows 95](https://www.manualsdir.com/manuals/719499/singer-psw-110-workbook.html?page=3). TrID calls XXX "Compucon/Singer PSW". No source says what a `.psw` file holds, or that the two are alike.

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read and write |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by Singer or Compucon was found.

- [embroidery-ksy: `singer_xxx`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/singer_xxx/README.md): compares 29 files of four programs

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 29 files

## Original software

- Singer Professional Sew-Ware (PSW); its [workbook for version 1.10](https://www.manualsdir.com/manuals/719499/singer-psw-110-workbook.html?page=3) can be read
- [Singer Futura 2004](https://archive.org/details/singer-futura-2004), at the Internet Archive

## Related formats

- [Singer CSD](../s/singer-csd-embroidery.md): for Singer's and Viking's small EU and Huskygram machines
- [Elna EMD](../e/elna-emd-embroidery.md): Embird also names this one for the memory cards of the XL-5000 and XL-6000

## Technical specification

Numbers have their low byte first. Lengths are in tenths of a millimetre. Every byte of the header that isn't listed is 0 in the samples.

| Offset | Size | Meaning |
|---|---|---|
| 23 | 4 | number of records; My Editor counts the end too |
| 39 | 2 | number of colours; Premier+ writes 0 |
| 45 | 2 | width |
| 47 | 2 | height |
| 49 | 2 + 2 | last position from the start, across and up; signed |
| 53 | 2 + 2 | start, from the left and lower edge |
| 123 | 4 | perhaps a date |
| 242 | 2 | 32 or 0 |
| 252 | 4 | place of the end record; Wilcom writes 0 |
| 256 | | stitches |

### Stitches

The first byte says how long the record is:

| First byte | Length | Meaning |
|---|---|---|
| `7D` | 5 | long stitch: across and up as 2-byte signed numbers |
| `7E` | 5 | long move without a stitch, in the same form |
| `7F` | 4 | command, then 2 bytes |
| any other | 2 | stitch: across and up, 1 signed byte each |

pystitch takes both long kinds as moves; libembroidery takes both as a cut and a move.

| Command after `7F` | Meaning |
|---|---|
| `01` | move without a stitch, by the 2 bytes |
| `03` | cut, by a guess of embroidery-ksy and the readers |
| `08` | next thread |
| `09` to `17` | thread on needle 1 to 15 |
| `18` or `7F` | end |

### Colours

They follow the 4 bytes of the end record: 2 zero bytes, 22 entries of 4 bytes (0, red, green, blue), 2 more bytes. Premier+ adds 1777 bytes that aren't understood.

## Open questions and notes

- With a count of 0 at byte 39, pystitch finds no colours in Premier+'s files. Counting the changes of thread would be safer.
- libembroidery finds the end through byte 252, and so gets nothing from Wilcom's files, where that is 0.
- pystitch loses the needle numbers, and doesn't know `7F 09`.
- Some of My Editor's files leave all colours 0 and use the needle numbers alone.
- Embird gives a limit of 20 changes of thread.

## Sources

- Date: <http://web.archive.org/web/20070622143700/http://www.achatina.de:80/sewing/help/exxxhelp/EXXXHELP.HTM> (help of the converter eXXXterminator 2.5, February 1999, has "XXX - Singer")
- [embroidery-ksy: `singer_xxx`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/singer_xxx/README.md)
- [pystitch: `XxxReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/XxxReader.py) and [`XxxWriter.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/XxxWriter.py)
- [libembroidery: `format-xxx.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-xxx.c)
- [Singer: guide to the Quantum XL-6000 conversion software](https://www.allbrands.com/misc_files/pdfs/Conversion_Sftwr_User_Guide.pdf) (PDF)
- [Singer: workbook for PSW 1.10](https://www.manualsdir.com/manuals/719499/singer-psw-110-workbook.html?page=3)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm); [limits](https://www.embird.net/manual/0300formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [TrID: definitions, X](https://mark0.net/soft-trid-deflist-x.html)
