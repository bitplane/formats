---
id: barudan-u01-embroidery
name: "Barudan U01 embroidery"
also_known_as: ["U??", "Barudan FDR", "Barudan FDR-3"]
kinds: ["vector"]
extensions: ["u00", "u01", "u02", "u03", "u36", "uxy"]
mime_types: []
platforms: []
developers: ["Barudan"]
first_released: "<=2002"
date_basis: "sourced limit: the oldest list found that names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "original software"]
---

# Barudan U01 embroidery

A pattern for a Barudan embroidery machine, stored stitch by stitch, with 3 bytes for each. It can name the needle to use, and so the colour of the thread is the one the machine has on that needle.

## How to recognise it

In the samples the first 128 bytes are all the digit `0` (`30`). The stitches start at byte 256. The extension is `.u` and a number from `01` to `36`, or `.uxy`.

## Versions and variants

The number in the extension is the number of the design on the disk, so `.u01` to `.u36` are the same format. [pystitch](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/__init__.py) also takes `.u00`. Wilcom's manual also lists newer Barudan machines (FDR-II and FDR-3) that use it; it says that FDR-3 files (`.U03`) can hold the real colours of the threads. Where these are stored isn't described there.

Barudan's [`.dat`](../b/barudan-dat-embroidery.md) and [`.dsb`](../b/barudan-dsb-embroidery.md) files use the same stitch records with another header.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |
| [DRAWings 8 PRO](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ) | writes, as "Barudan FDR" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Barudan. The source of two readers is used here:

- [pyembroidery: `U01Reader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/U01Reader.py)
- [libembroidery: `format-u01.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-u01.c)
- [Wilcom: supported machine types](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-2.htm): which Barudan machines use it
- [embroidery-ksy: `barudan_u01`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/barudan_u01/README.md): the header and the records, compared with samples of three programs. Its files and commits have no marks of AI tools

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): fifteen `.u01` files, 547 to 1,150 bytes, made with Wilcom, Wings My Editor and pyembroidery. None is an FDR-3 file with colours. Not opened here.

## Original software

None found. In December 2026 archive.org was searched for Barudan and had only manuals. The web was searched for the maker's software as well. The [software page of Barudan America](https://www.barudanamerica.com/software/) has no download, and www.barudan.com did not answer.

## Related formats

- [Barudan DSB embroidery](../b/barudan-dsb-embroidery.md) and [Barudan DAT embroidery](../b/barudan-dat-embroidery.md): the same stitch records
- [Barudan FDR and FMC disk](../b/barudan-fdr-fmc-disk.md): the machines' own floppy disks

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 128 | the digit `0` in every byte |
| 128 | 8 | smallest x, smallest y, largest x, largest y, 2 bytes each, signed, in tenths of a millimetre |
| 136 | 4 | 0 in all samples |
| 140 | 4 | number of records, with the end record |
| 144 | 4 | last position, x and y, 2 bytes each |
| 148 | 108 | zeros |
| 256 | 3 each | stitch records |

Numbers in the header have their low byte first. The two readers skip the header; its layout is from embroidery-ksy, which worked it out from the samples.

One record:

| Byte | Meaning |
|---|---|
| 0 | control |
| 1 | vertical move, 0 to 255 |
| 2 | horizontal move, 0 to 255 |

Moves count from the last position, in tenths of a millimetre. Bit 5 of the control byte (`20`) makes the horizontal move negative, bit 6 (`40`) the vertical one. pyembroidery turns the vertical axis over.

The lowest 5 bits of the control byte say what to do. A move that is not 0 is made in each case. This is pyembroidery's table:

| Value | Meaning |
|---|---|
| 0 | stitch |
| 1 | move without a stitch |
| 2, 3 | go fast, then stitch or move |
| 4, 5 | go slow, then stitch or move |
| 6 | cut the top thread |
| 7 | cut the bobbin thread |
| 8 | stop |
| 9 to `17` | use needle 1 to 15 |
| `18` | end |

A comment in pyembroidery says that a machine sometimes adds data at the end that starts with the whole control byte `2B`, and that it should not be read. But its test for it comes too late: `2B` has the value `0B` in the lowest 5 bits, so it is taken as needle 3 before. That looks like a slip.

libembroidery knows less: 0 in the lowest 4 bits is a stitch, 1 in the lowest 5 a move, `F8`, `87` or `91` as the whole byte the end, and everything else a stop.

## Open questions and notes

- The colours in FDR-3 files are not read by either reader, and where they are stored is not known.
- Wings My Editor writes other values than Wilcom for the last position.

## Sources

- Date: <http://web.archive.org/web/20060820055949/http://www.wilcom.com.au/support/truesizer/faq_detail.cfm?id=179> (Wilcom, 23 October 2002: the formats of TrueSizer 7.1, with ".U?? (Barudan)")
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [pyembroidery: `U01Reader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/U01Reader.py)
- [pystitch: `__init__.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/__init__.py): the list of endings
- [libembroidery: `format-u01.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-u01.c)
- [Wilcom: supported machine types](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-2.htm)
- [embroidery-ksy: `barudan_u01`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/barudan_u01/README.md)
- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e)
- [DRAWings 8 questions and answers](https://drawstitch.com/index.php/Products/DRAWings_8/FAQ)
