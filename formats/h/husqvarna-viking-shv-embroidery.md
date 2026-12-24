---
id: husqvarna-viking-shv-embroidery
name: "Husqvarna Viking SHV embroidery"
also_known_as: ["SHV", "Designer I"]
kinds: ["vector"]
extensions: ["shv"]
mime_types: []
platforms: []
developers: ["Husqvarna Viking"]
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
needs: ["date", "samples", "original software"]
---

# Husqvarna Viking SHV embroidery

A pattern for the Husqvarna Viking Designer I embroidery machine. It holds a name, a small picture in 16 colours, the colours of the threads and the stitches.

## How to recognise it

The file starts with the 86-byte text `Embroidery disk created using software licensed from Viking Sewing Machines AB, Sweden`.

## Versions and variants

The size of the picture can be stored in one byte or in two; see below.

The pattern is part of a set of folders. `MENU_SEL.PHV` at the top holds the name and the menu labels, each folder `MENU_01` to `MENU_04` has a file such as `MENU_01.MHV`, and the patterns are files such as `DES01_01.SHV`. The KDE page says that `.PHV` and `.MHV` files also have a small picture in them. Some patterns were sold as an EXE that unpacks to such folders.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KDE community: Husqvarna Viking SHV](https://community.kde.org/Projects/Liberty/File_Formats/Husqvarna_Viking_SHV): the whole layout, worked out for the Liberty project
- [libembroidery: `format-shv.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-shv.c)
- [pyembroidery: `ShvReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ShvReader.py) and [`EmbThreadShv.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/EmbThreadShv.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Husqvarna HUS embroidery](../h/husqvarna-hus-embroidery.md): the older Husqvarna format; the thread numbers seem to be the same
- [VP3 embroidery](../v/vp3-embroidery.md): a newer one

## Technical specification

Numbers have their high byte first.

| Size | Meaning |
|---|---|
| 86 | the text above |
| 1 | length of the name |
| as given | name; the longest seen has 12 characters |
| 6 or 15 | size of the picture |
| as worked out | picture |
| 19 | summary |
| 14 each | colours |
| to the end | stitches |

**Picture.** If the first three bytes are `FF FF 01`, six 2-byte numbers follow; otherwise there are six single bytes. They are the height, the width, and then half the width and half the height, twice. The KDE page has this order. The two readers take the width first, but work out the same length. The picture has 4 bits for each pixel, and every line is filled up to a whole byte. Which colours the 16 values stand for isn't said. The readers know only the form with single bytes.

**Summary.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of colours |
| 1 | 6 | not known; seen as `C4 28 00`, one changing byte, `00 00` |
| 7 | 8 | right, top, left and bottom edge, 2 bytes each, signed, in tenths of a millimetre |
| 15 | 4 | number of stitches |

**One colour.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of stitches in this colour |
| 4 | 1 | number of the thread colour, below |
| 5 | 3 | not known, seen as `02 00 00` |
| 8 | 2 | part number of the thread, in decimal digits of 4 bits |
| 10 | 4 | starting point, 2 bytes for each direction |

The thread colours are fixed. libembroidery's list:

| Number | Colour | Number | Colour | Number | Colour |
|---|---|---|---|---|---|
| 0 | black | 9 | orange | 26 | light pink |
| 1 | blue | 10 | pink | 27 | light brown |
| 2 | green | 11 | brown | 33 | dark blue |
| 3 | red | 12 | white | 34 | dark green |
| 4 | purple | 19 | light red | 35 | dark red |
| 5 | yellow | 20 | light purple | 36 | dark purple |
| 6 | grey | 21 | light yellow | 37 | dark yellow |
| 7 | light blue | 22 | light grey | 38 | dark grey |
| 8 | light green | 25 | light orange | 41, 42 | dark orange, dark pink |

The numbers from 0 to 42 that are not in the table are black there too. Its source has the red, green and blue values.

**Stitches.** Each is two signed bytes, the horizontal and the vertical move, in tenths of a millimetre from the last position. A first byte of `80` is a command:

| Bytes | Meaning |
|---|---|
| `80 01` | long move: two signed 2-byte numbers follow |
| `80 02` | end of the long move |
| `80 03` | not known, perhaps a deleted stitch |
| `80 A0`, `80 00` | start and end of a short move without stitches (KDE page only) |

A change of thread has no command. It comes when the number of stitches for the colour is used up. Every command counts as one stitch there, and `80 01` as three.

## Open questions and notes

- Both readers go back 2 bytes after the last colour, so for them the last colour record is 12 bytes long. The KDE page doesn't say this.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [KDE community: Husqvarna Viking SHV](https://community.kde.org/Projects/Liberty/File_Formats/Husqvarna_Viking_SHV)
- [libembroidery: `format-shv.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-shv.c)
- [pyembroidery: `ShvReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ShvReader.py)
- [`EmbThreadShv.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/EmbThreadShv.py)
