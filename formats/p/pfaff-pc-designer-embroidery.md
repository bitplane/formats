---
id: pfaff-pc-designer-embroidery
name: "Pfaff PC-Designer embroidery"
also_known_as: ["PCD", "PCD2", "PCQ", "PCS", "PCM"]
kinds: ["vector"]
extensions: ["pcd", "pcq", "pcs", "pcm"]
mime_types: []
platforms: []
developers: ["Pfaff"]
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

# Pfaff PC-Designer embroidery

A pattern for a Pfaff home embroidery machine, with the colours of the threads and 9 bytes for each stitch. The three extensions stand for different machines and hoops; the layout is one.

## How to recognise it

The first byte is the character `2`. The second byte says which kind it is, and it should fit the extension. In a `.pcm` the next two bytes are `00 10`, in the others `10 00`: 16 colours, with the high or the low byte first.

## Versions and variants

| Second byte | Extension | Hoop |
|---|---|---|
| 0 | `.pcd` | not said |
| 1 | `.pcq` | the large MAXI hoop |
| 2 | `.pcs` | small, 80 × 80 mm |
| 3 | `.pcs` | large, 115 × 120 mm |

`.pcm` is the same kind of file with its high bytes first and with fixed colours. By [TrID's list](https://mark0.net/soft-trid-deflist-p.html) it is the one for the Mac and `.pcs` the one for PCs.

An older `.pcd`, from Pfaff's earlier design programs, is plain text. The kinds in the table came after it and are also called PCD2. No layout of the text kind was found. One of its columns is called "Quer", which is German for "across". A free DOS program by Kenneth Porter, [PCD2TEXT](http://web.archive.org/web/20061105111119/http://www.sewingwitch.com/sewing/bin/pcd2text.html) of June 1996, turned the newer kind into the older one, without the colours.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes |
| [pyembroidery](https://github.com/EmbroidePy/pyembroidery) (Python) | reads |
| [ThrEd4](https://github.com/dgswilkins/ThrEd4) (Windows) | reads and writes `.pcs` |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm) | in its list, to read and to write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from Pfaff. A user's description and the source of three readers are used here:

- [Kenneth Porter: Pfaff PCD2 file format](http://web.archive.org/web/20061105111135/http://www.sewingwitch.com/sewing/bin/pcd2fmt.html) (June 1999, archived)
- [pyembroidery: `PcdReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PcdReader.py)
- [libembroidery: `format-pcd.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcd.c), [`format-pcq.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcq.c) and [`format-pcs.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcs.c)
- [ThrEd4: `PCS.cpp`](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/ThrEd4/PCS.cpp)

## Samples

- [EmbroidePy samples](https://github.com/EmbroidePy/samples/tree/6e65f1ae8599b1e04d3e082aae1b86abed52ec9e) (MIT): 16 `.pcs` and 9 `.pcm` files. Not opened here

## Original software

- [PC-Designer 3.0A](https://archive.org/details/pfaff-pc-designer-software-3.0a) of 1994 and [PC-Designer 2.2 for Windows](https://archive.org/details/pfaff_pc_designer_2.2) of 1998, at the Internet Archive

## Related formats

- [Pfaff MAX embroidery](../p/pfaff-max-embroidery.md) and [Pfaff KSM embroidery](../p/pfaff-ksm-embroidery.md): other Pfaff files
- [Pfaff 9MM and SPX](../p/pfaff-9mm-spx-stitch.md): Embird puts these in one group with `.pcd`

## Technical specification

Numbers have their low byte first in `.pcd`, `.pcq` and `.pcs`.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | version, always the character `2` (byte 0x32) |
| 1 | 1 | kind and hoop, as above |
| 2 | 2 | number of colours: 16 in `.pcs`; 0 in `.pcd` and `.pcq` by Porter's description. ThrEd4 takes only 16 |
| 4 | 4 each | colours: red, green, blue and a byte that isn't used. Porter has blue first and red third |
| after the colours | 2 | number of stitches; by Porter, changes of colour aren't counted |
| then | 9 each | stitch records |

| Byte of a record | Size | Meaning |
|---|---|---|
| 0 | 1 | fraction of the horizontal position, in 1/256 of a step |
| 1 | 3 | horizontal position, signed |
| 4 | 1 | fraction of the vertical position |
| 5 | 3 | vertical position, signed |
| 8 | 1 | command |

The fractions come from ThrEd4; the other two readers skip these bytes. The positions are measured from the lower left corner of the hoop, not from the last stitch. A step is 1/6 mm in pyembroidery and ThrEd4; libembroidery takes it as 0.1 mm.

| Command | Meaning |
|---|---|
| 0 | stitch |
| 2 | stitch; Porter saw this only after an area was filled |
| bit 0 set | change of thread. ThrEd4 has 3 here, and the first byte of the record is then the number of the colour |
| bit 2 set | move without a stitch; a cut for libembroidery |

After the last record come 13 bytes with the file name of a BMP picture, then remarks that end in a zero byte. ThrEd4 has 14 bytes here, which fits a file with no remarks.

If all the colours in the file are black, libembroidery looks for them in a separate file next to the pattern.

### The `.pcm` file

From [embroidery-ksy](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/pfaff_pcm/README.md), which looked at samples of two programs, and from pyembroidery. Numbers have their **high** byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | the character `2` |
| 1 | 1 | hoop, 2 or 3 |
| 2 | 2 | number of colours, 16 |
| 4 | 2 each | colours, each a number from 0 to 15 |
| then | 2 | number of records; not reliable |
| then | 9 each | records: horizontal position (3 bytes, signed) and its fraction (1 byte), vertical position in the same way, command (1 byte) |

The commands are 0 for a stitch, 3 for a change of thread and 4 for a move without a stitch. A change of thread stands at position 0, 0 and has the number of the colour in the last of the 3 bytes of the horizontal position. The first record is one. There is no end mark, so a reader goes on to the end of the file.

| Number | Colour | Number | Colour |
|---|---|---|---|
| 0 | black | 8 | red |
| 1 | navy, `000080` | 9 | green, `008000` |
| 2 | blue, `0000FF` | 10 | lime |
| 3 | teal, `008080` | 11 | olive |
| 4 | cyan | 12 | yellow |
| 5 | purple | 13 | grey, `808080` |
| 6 | magenta | 14 | silver |
| 7 | maroon | 15 | white |

## Open questions and notes

- The readers don't agree on the size of a step. ThrEd4 and pyembroidery, which were written apart from each other, both have 1/6 mm.
- Nor do they agree with Porter on the order of the colours.
- pyembroidery and pystitch stop reading at command 2, which Porter calls a stitch ([issue 104](https://github.com/inkstitch/pystitch/issues/104)).
- Embird gives these [limits](https://www.embird.net/manual/0300formats.htm): 16 threads, 65,535 stitches, 120 × 115 mm.
- `.pcd` is also [Kodak Photo CD](../p/photo-cd.md), a picture.

## Sources

- Date: <http://web.archive.org/web/20070622143700/http://www.achatina.de:80/sewing/help/exxxhelp/EXXXHELP.HTM> (help of the converter eXXXterminator 2.5, February 1999, has "PCS - Pfaff home")
- [Kenneth Porter: Pfaff PCD2 file format](http://web.archive.org/web/20061105111135/http://www.sewingwitch.com/sewing/bin/pcd2fmt.html)
- [Kenneth Porter: PCD2TEXT](http://web.archive.org/web/20061105111119/http://www.sewingwitch.com/sewing/bin/pcd2text.html)
- [Kenneth Porter: links about Pfaff](http://web.archive.org/web/20061105110740/http://www.sewingwitch.com/sewing/sewpfaff.html): "the older PCD text format"
- [embroidery-ksy: `pfaff_pcm`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/pfaff_pcm/README.md)
- [KXStitch: a request for Pfaff's format](https://sourceforge.net/p/kxstitch/feature-requests/5/): PCD2 follows an older kind in plain text
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [pyembroidery: `PcmReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PcmReader.py)
- [pyembroidery: `PcdReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PcdReader.py)
- [libembroidery: `format-pcd.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcd.c)
- [`format-pcq.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcq.c)
- [`format-pcs.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcs.c)
- [ThrEd4: `PCS.cpp`](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/ThrEd4/PCS.cpp)
