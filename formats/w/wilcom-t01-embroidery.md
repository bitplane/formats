---
id: wilcom-t01-embroidery
name: "Wilcom T01 embroidery"
also_known_as: ["Wilcom Tajima"]
kinds: ["vector"]
extensions: ["t01"]
mime_types: []
platforms: []
developers: ["Wilcom"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Wilcom T01 embroidery

A pattern for a Tajima embroidery machine without a header, in one of the files Wilcom's software made for punching paper tapes. The stitches are those of a [Tajima DST](../t/tajima-dst-embroidery.md) file.

## How to recognise it

There is no header. In the third byte of every record, bits 0 and 1 are set.

## Versions and variants

The other files of this family are in a table on the page of [T09](../w/wilcom-t09-embroidery.md#versions-and-variants).

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm) | in its list, to read and to write |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats, as Wilcom Tajima |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Wilcom's manual says which machine the file is for; the layout comes from the reader's source.

- [libembroidery: `format-t01.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-t01.c)
- [Wilcom EmbroideryStudio: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm): "Tajima (Wilcom DST format)"
- [KDE community: Tajima Ternary](https://community.kde.org/Projects/Liberty/File_Formats/Tajima_Ternary): the stitch code

## Samples

None recorded yet.

## Original software

- Wilcom's embroidery design software. [EmbroideryStudio's manual](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm) lists the format.

## Related formats

- [Tajima DST embroidery](../t/tajima-dst-embroidery.md): the same stitches after a header
- [Happy TAP embroidery](../h/happy-tap-embroidery.md): the same stitches, also without a header
- [Wilcom T09 embroidery](../w/wilcom-t09-embroidery.md): the same kind of file for Pfaff machines
- [Wilcom tape codes](../w/wilcom-tape-codes.md): the same for Barudan, Zangs, ZSK, Plauen and Saurer

## Technical specification

The file is a list of 3-byte records from its first byte. A move is a sum of 1, 3, 9, 27 and 81 tenths of a millimetre, each added, taken away or left out. Every set bit stands for one of them:

| Bit | Byte 0 | Byte 1 | Byte 2 |
|---|---|---|---|
| `80` | up 1 | up 3 | move without a stitch; the reader takes it as a cut |
| `40` | down 1 | down 3 | with `80`: change of thread or stop |
| `20` | up 9 | up 27 | up 81 |
| `10` | down 9 | down 27 | down 81 |
| `08` | left 9 | left 27 | left 81 |
| `04` | right 9 | right 27 | right 81 |
| `02` | left 1 | left 3 | always set |
| `01` | right 1 | right 3 | always set |

A third byte of `F3` ends the pattern. The reader looks for the thread colours in a separate file next to the pattern.

## Open questions and notes

- libembroidery's own list calls the format Pfaff. Wilcom's manual and Embird both say Tajima, and the stitches are Tajima's.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [libembroidery: `format-t01.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-t01.c)
- [Wilcom EmbroideryStudio: Wilcom file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-5.htm)
- [KDE community: Tajima Ternary](https://community.kde.org/Projects/Liberty/File_Formats/Tajima_Ternary)
