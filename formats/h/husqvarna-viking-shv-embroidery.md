---
id: husqvarna-viking-shv-embroidery
name: "Husqvarna Viking SHV embroidery"
also_known_as: ["SHV", "Designer I"]
kinds: ["vector"]
extensions: ["shv", "mhv", "phv"]
mime_types: []
platforms: []
developers: ["Husqvarna Viking"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: ["fmt/2004"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Husqvarna Viking SHV embroidery

A pattern for the Husqvarna Viking Designer I embroidery machine. It holds a name, a small picture in 16 colours, the colours of the threads and the stitches.

## How to recognise it

The file starts with the 86-byte text `Embroidery disk created using software licensed from Viking Sewing Machines AB, Sweden`. PRONOM has the same text as the mark of `.mhv` and `.phv` files.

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
- [embroidery-ksy: `husqvarna_shv`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/husqvarna_shv/README.md): the layout, compared with samples of two programs. Its files and commits have no marks of AI tools
- [PRONOM fmt/2004](https://pronom.nationalarchives.gov.uk/fmt/2004): the mark at the start and the three endings

## Samples

- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT licence): ten `.shv` files, 1,270 to 7,095 bytes, made with Wilcom and Wings My Editor. There are no menu files. Not opened here.
- [Husqvarna design disk 138](https://archive.org/details/husqvarna-embroidery-disk-138), a raw copy of a diskette for the Designer I
- [design disk 36, Summer Flowers, disk 2](https://archive.org/details/embroidery-36-summer-flowers-disk-2), another raw copy. What is on the two disks was not seen

## Original software

Not found. The Internet Archive was searched for the name of the machine and has only design disks. The disc of the [Professional Embroidery System 5](https://archive.org/details/husqvarna-viking-professional-embroidery-system-5-1998) (1998) has no `.shv` files in its list. The files were made for the machine; [Embird Plus 7.20](https://archive.org/details/tucows_250854_Embird_Plus) (2002) is a program of another maker.

## Related formats

- [Husqvarna HUS embroidery](../h/husqvarna-hus-embroidery.md): the older Husqvarna format; the thread numbers seem to be the same
- [VP3 embroidery](../v/vp3-embroidery.md): a newer one
- [Husqvarna DHV embroidery](../h/husqvarna-dhv-embroidery.md): named beside this one in mySewnet Digitizing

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

**Stitches.** Each is two signed bytes, the horizontal and the vertical move, in tenths of a millimetre from the last position. Down is positive. A first byte of `80` is a command:

| Bytes | Meaning |
|---|---|
| `80 01` | long move: two signed 2-byte numbers follow |
| `80 02` | end of the long move |
| `80 03` | not known, perhaps a deleted stitch |
| `80 A0`, `80 00` | start and end of a short move without stitches (KDE page only) |

A change of thread has no command. It comes when the number of stitches for the colour is used up. Every command counts as one stitch there, and `80 01` as three.

### Menu files

These come from the KDE page, which is not sure of all of it.

`MENU_SEL.PHV` has, in this order:

- the 86-byte text
- the name of the pattern, 16 times
- the labels of the four menus, 16 times each, perhaps once for each language
- a table of four rows, which looks like a weight for each bit: 120, 82, 44 and 6
- a picture: one byte for the height, one for the width, then 4 bits for each pixel, every line filled up to a whole byte

`MENU_01.MHV` and the other three have:

- the 86-byte text
- the label of the menu, 16 times
- some values that are not known: 119, 251 and 6
- a list of 36 bytes, not known
- a picture with 4 bits for each pixel

## Open questions and notes

- Both readers go back 2 bytes after the last colour, so for them the last colour record is 12 bytes long. That makes them read the last 2 bytes of the record as a stitch. The KDE page doesn't say this, and embroidery-ksy found that in all its samples the stitches start right after the full record of 14 bytes.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [KDE community: Husqvarna Viking SHV](https://community.kde.org/Projects/Liberty/File_Formats/Husqvarna_Viking_SHV)
- [libembroidery: `format-shv.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-shv.c)
- [pyembroidery: `ShvReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/ShvReader.py)
- [`EmbThreadShv.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/EmbThreadShv.py)
- [embroidery-ksy: `husqvarna_shv`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/husqvarna_shv/README.md)
- [PRONOM fmt/2004](https://pronom.nationalarchives.gov.uk/fmt/2004)
- [EmbroidePy sample set](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e)
