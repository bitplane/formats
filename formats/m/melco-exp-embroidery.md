---
id: melco-exp-embroidery
name: "Melco EXP embroidery"
also_known_as: ["EXP", "Bernina EXP", "Expanded embroidery format"]
kinds: ["vector"]
extensions: ["exp"]
mime_types: []
platforms: []
developers: ["Melco"]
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

# Melco EXP embroidery

A plain list of stitches, two bytes each, with no header, no colours and no end mark. "EXP" stands for "expanded": Melco's programs also have a condensed file, [CND](../c/condensed-embroidery-cnd.md), from which the stitches are worked out. Bernina's home machines read EXP from a USB stick, and nearly every embroidery program can write it.

## How to recognise it

There is nothing fixed. A reader can walk through the file: every `80` in the place of a first byte must be followed by one of the commands below, and the records must end exactly at the end of the file. [TrID](https://mark0.net/soft-trid-deflist-e.html) lists it twice, as "Melco embroidery design" and "Expanded embroidery format".

## Versions and variants

Bernina's EXP is the same, byte for byte, as Wilcom's for Melco. Next to it on the stick lie an `.inf` file with the colours and a `.bmp` picture. The programs differ in their commands:

| Program | Move | Cut |
|---|---|---|
| Wilcom | `80 04`, then two stitches of 0, 0 | `80 80 07 00` |
| Premier+ | `80 04` | none |
| Wings My Editor | `80 02`; `80 04` for the last one before a change of thread | `80 80 07 00` |
| pystitch | `80 04` | `80 80 07 00` |

## What opens it

| Program | What it does |
|---|---|
| [pystitch](https://github.com/inkstitch/pystitch) and pyembroidery (Python) | read and write |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes |
| [Melco DesignShop](https://www.melco-service.com/docs/DS_V9_090309/Working_with_Files_in_DesignShop.htm) | the maker's own program |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) | reads and writes, as "Melco / BERNINA USB Stick" |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by Melco was found.

- [Notes on EXP by Rudolf of achatina.de](https://web.archive.org/web/20130830195235id_/http://www.achatina.de:80/sewing/main/Exp.htm) (archived)
- [EduTechWiki: Embroidery format EXP](https://web.archive.org/web/20250608035515/https://edutechwiki.unige.ch/en/Embroidery_format_EXP) (archived)
- [embroidery-ksy: `melco_exp`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/melco_exp/README.md): compares 35 files of six programs

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 35 files, some with `.inf` and `.bmp`
- Discs by Bernina at the Internet Archive: [Bernina 830 Design](https://archive.org/details/Bernina830Design) (2008) has designs as `.EXP` with `.bmp` pictures, and [Bernina Artista 630 & 640](https://archive.org/details/BerninaArtista630640) (2005) has 196 `.exp` files for its simulator of the machine. Only the lists of contents were read

## Original software

- Melco's EDS and its successor DesignShop. [Melco's service site](https://melco-service.com/eds.html) still has the manuals of EDS III and IV

## Related formats

- [Condensed embroidery (CND)](../c/condensed-embroidery-cnd.md) and [Melco OFM](../m/melco-ofm-embroidery.md): Melco's files with shapes in place of stitches
- [Melco ASD](../m/melco-asd-embroidery.md): what Melco's programs send to the machine

## Technical specification

The file is a list of records from its first byte. A stitch is 2 signed bytes, across and up, in tenths of a millimetre from the last position. A first byte of `80` starts a command of 4 bytes:

| Bytes | Meaning |
|---|---|
| `80 01 00 00` | next thread, or stop |
| `80 02` *x y* | move without a stitch |
| `80 04` *x y* | move without a stitch |
| `80 80 07 00` | cut the thread. The `07` isn't a move |

The sources don't agree on `80 02`: pystitch and libembroidery read it as an ordinary stitch, but My Editor writes it for its moves. In the notes from achatina any odd second byte is a change of thread, and libembroidery follows that; it also takes 4 and 6 as a cut with a move.

### The colour file `.inf`

[embroidery-ksy](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/color_inf/README.md) worked out this one. Its numbers have their **high** byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 1 |
| 4 | 4 | 8 |
| 8 | 4 | length of the file less 8 |
| 12 | 4 | number of colours |
| 16 | | records |

| Byte of a record | Size | Meaning |
|---|---|---|
| 0 | 2 | length of the record |
| 2 | 2 | number of the colour, from 1 |
| 4 | 3 | red, green, blue |
| 7 | 1 | 0 |
| 8 | 1 | the number again, or 0 |
| 9 | | two texts, each with a zero byte at its end: the maker of the thread and the name of the colour |

## Open questions and notes

- libembroidery ends its files with `80 10 00 00`. No other program was found to do that, and the other readers don't know it.
- pystitch stops at a command it doesn't know, without a message.
- libembroidery lists one more Melco ending, `.dem`, but its [reader](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-dem.c) is only a stand-in. Nothing from Melco was found that names it.

## Sources

- Date: <http://web.archive.org/web/20070622143700/http://www.achatina.de:80/sewing/help/exxxhelp/EXXXHELP.HTM> (help of the converter eXXXterminator 2.5, February 1999, has "EXP - Dos Expanded (Melco)")
- [Melco DesignShop 9: working with files](https://www.melco-service.com/docs/DS_V9_090309/Working_with_Files_in_DesignShop.htm): "Melco Expanded Files (*.exp)"
- [Notes on EXP by Rudolf of achatina.de](https://web.archive.org/web/20130830195235id_/http://www.achatina.de:80/sewing/main/Exp.htm)
- [EduTechWiki: Embroidery format EXP](https://web.archive.org/web/20250608035515/https://edutechwiki.unige.ch/en/Embroidery_format_EXP)
- [embroidery-ksy: `melco_exp`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/melco_exp/README.md) and [`color_inf`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/color_inf/README.md)
- [pystitch: `ExpReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/ExpReader.py) and [`ExpWriter.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/ExpWriter.py)
- [libembroidery: `format-exp.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-exp.c)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [TrID: definitions, E](https://mark0.net/soft-trid-deflist-e.html)
