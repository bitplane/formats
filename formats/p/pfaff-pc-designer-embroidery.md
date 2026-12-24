---
id: pfaff-pc-designer-embroidery
name: "Pfaff PC-Designer embroidery"
also_known_as: ["PCD", "PCQ", "PCS", "PCM"]
kinds: ["vector"]
extensions: ["pcd", "pcq", "pcs"]
mime_types: []
platforms: []
developers: ["Pfaff"]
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

# Pfaff PC-Designer embroidery

A pattern for a Pfaff home embroidery machine, with the colours of the threads and 9 bytes for each stitch. The three extensions stand for different machines and hoops; the layout is one.

## How to recognise it

There is no signature. The second byte says which kind it is, and it should fit the extension.

## Versions and variants

| Second byte | Extension | Hoop |
|---|---|---|
| 0 | `.pcd` | not said |
| 1 | `.pcq` | the large MAXI hoop |
| 2 | `.pcs` | small, 80 × 80 mm |
| 3 | `.pcs` | large, 115 × 120 mm |

Wilcom's manual lists a fourth Pfaff extension, `.pcm`. pyembroidery has a separate reader for it.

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

One search found no layout from Pfaff. The source of three readers is used here:

- [pyembroidery: `PcdReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PcdReader.py)
- [libembroidery: `format-pcd.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcd.c), [`format-pcq.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcq.c) and [`format-pcs.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcs.c)
- [ThrEd4: `PCS.cpp`](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/ThrEd4/PCS.cpp)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Pfaff MAX embroidery](../p/pfaff-max-embroidery.md) and [Pfaff KSM embroidery](../p/pfaff-ksm-embroidery.md): other Pfaff files

## Technical specification

Numbers have their low byte first in `.pcd`, `.pcq` and `.pcs`.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | version; ThrEd4 takes only `32` (the digit 2) |
| 1 | 1 | kind and hoop, as above |
| 2 | 2 | number of colours; ThrEd4 takes only 16 |
| 4 | 4 each | colours: red, green, blue and a byte that isn't used |
| after the colours | 2 | number of stitches |
| then | 9 each | stitch records |

| Byte of a record | Size | Meaning |
|---|---|---|
| 0 | 1 | fraction of the horizontal position, in 1/256 of a step |
| 1 | 3 | horizontal position, signed |
| 4 | 1 | fraction of the vertical position |
| 5 | 3 | vertical position, signed |
| 8 | 1 | command |

The fractions come from ThrEd4; the other two readers skip these bytes. The positions are measured from a corner of the hoop, not from the last stitch. A step is 1/6 mm in pyembroidery and ThrEd4; libembroidery takes it as 0.1 mm.

| Command | Meaning |
|---|---|
| 0 | stitch |
| bit 0 set | change of thread. ThrEd4 has 3 here, and the first byte of the record is then the number of the colour |
| bit 2 set | move without a stitch; a cut for libembroidery |

ThrEd4 has 14 more bytes after the last record: the file name of a picture, or zeros.

If all the colours in the file are black, libembroidery looks for them in a separate file next to the pattern.

`.pcm` files are the same in outline, as pyembroidery reads them, with the high byte first. There are 2 unknown bytes, a 2-byte number of colours, then 2 bytes for each colour: a number from 0 to 15 for one of 16 fixed colours. A 2-byte number of stitches follows. In the 9-byte records each 3-byte position comes before its extra byte.

## Open questions and notes

- The readers don't agree on the size of a step. ThrEd4 and pyembroidery, which were written apart from each other, both have 1/6 mm.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [pyembroidery: `PcmReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PcmReader.py)
- [pyembroidery: `PcdReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/c16d1b46390a1632ee36ff98eb8b3ec01934a8e9/pyembroidery/PcdReader.py)
- [libembroidery: `format-pcd.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcd.c)
- [`format-pcq.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcq.c)
- [`format-pcs.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-pcs.c)
- [ThrEd4: `PCS.cpp`](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/ThrEd4/PCS.cpp)
