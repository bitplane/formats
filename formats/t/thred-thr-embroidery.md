---
id: thred-thr-embroidery
name: "ThrEd THR embroidery"
also_known_as: ["THR", "Thred"]
kinds: ["vector"]
extensions: ["thr"]
mime_types: []
platforms: ["Windows"]
developers: ["ThrEd project"]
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
needs: ["date", "samples"]
---

# ThrEd THR embroidery

The working file of ThrEd, a free embroidery program for Windows. It holds the stitches and also the shapes they were made from, the colours, the fills and the name of the picture behind the pattern.

## How to recognise it

The file starts with `rht` (`72 68 74`) and a byte for the version: 0, 1 or 2.

## Versions and variants

| Version | What it has |
|---|---|
| 0 | a short header |
| 1 | a longer header with the hoop, the name of the maker and the settings for textures |
| 2 | bigger records for the shapes, with gradients, feathering and underlay |

## What opens it

| Program | What it does |
|---|---|
| [ThrEd4](https://github.com/dgswilkins/ThrEd4) (Windows, C++) | reads all versions, writes version 2 |
| [ThrEd](https://github.com/thinkuped/thred) | the older source |
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads and writes the stitches and colours |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ThrEd4: tables of the format](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/Documents/THR-File-Format-V0.csv) for version 0, [version 1](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/Documents/THR-File-Format-V1.csv) and [version 2](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/Documents/THR-File-Format-V2.csv)
- [ThrEd4: `ThrEdTypes.h`](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/ThrEd4/ThrEdTypes.h) and [`formHeader.h`](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/ThrEd4/formHeader.h): the bits of a stitch and the record of a shape
- [libembroidery: `format-thr.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-thr.c)

## Samples

None recorded yet.

## Original software

- [ThrEd4](https://github.com/dgswilkins/ThrEd4)
- [Thred32](https://sourceforge.net/projects/thred32/), a version in Delphi

## Related formats

- [Pfaff PC-Designer embroidery](../p/pfaff-pc-designer-embroidery.md): ThrEd can write it, and uses the same step of 1/6 mm

## Technical specification

Numbers have their low byte first.

**Header, 26 bytes.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `rht` |
| 3 | 1 | version: 0, 1 or 2 |
| 4 | 4 | length of the header and the stitches |
| 8 | 2 | number of stitches |
| 10 | 2 | kind of hoop |
| 12 | 2 | number of shapes |
| 14 | 2 | length of the corner points |
| 16 | 2 | number of corner points |
| 18 | 2 | length of the guide lines |
| 20 | 2 | number of guide lines |
| 22 | 2 | length of the clipboard data |
| 24 | 2 | number of clipboard points |

**Second part of the header, 144 bytes, in versions 1 and 2.**

| Offset | Size | Meaning |
|---|---|---|
| 26 | 8 | size of the hoop, two floating-point numbers |
| 34 | 4 | steps per millimetre, floating point |
| 38 | 50 | name of the person who made it |
| 88 | 50 | name of the last person to change it |
| 138 | 1 | format to export: 0 PCS, 1 DST, 2 PES |
| 139 | 1 | reserved |
| 140 | 4 | number of texture points |
| 144 | 26 | reserved |

**Stitches, 12 bytes each.** Two 4-byte floating-point numbers give the position, in steps of 1/6 mm, and 4 bytes give what kind of stitch it is:

| Bits | Meaning |
|---|---|
| 0 to 3 | colour |
| 4 to 13 | number of the shape it belongs to |
| 19 | belongs to no shape |
| 20 | centre walk |
| 21 | edge walk |
| 22 | underlay |
| 23 | knot |
| 24 | feathering |
| 25 to 27 | layer |
| 29, 30 | 0 no shape, 1 fill, 2 border, 3 appliqué |
| 31 | changed by hand |

**After the stitches**, in this order:

| Size | Meaning |
|---|---|
| 16 | file name of the background picture |
| 4 | background colour |
| 64 | 16 thread colours: red, green, blue and an unused byte |
| 64 | 16 more colours, the user's own choice for the colour dialog |
| 16 | thickness of each thread, one character |
| 68 each, 128 in version 2 | shapes |
| 8 each | corner points, two floating-point numbers |
| 4 each | guide lines for satin fills: two 2-byte numbers of corner points |
| 8 each | clipboard points, two floating-point numbers |
| 6 each | texture points: a floating-point height and a 2-byte line number |

**One shape.** The record has no gaps.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | attributes |
| 1 | 2 | number of corners |
| 3 | 1 | kind of shape |
| 4 | 1 | colour of the fill |
| 5 | 1 | colour of the border |
| 6 | 2 | number of clipboard points in the border |
| 8 | 4 | corners; a memory address, worthless in the file |
| 12 | 4 | satin guides or an angle |
| 16 | 4 | clipboard data of the border |
| 20 | 2 | number of satin guides |
| 22 | 2 | a setting that depends on the kind of fill |
| 24 | 16 | rectangle around the shape: left, top, right, bottom, 4 floating-point numbers |
| 40 | 1 | kind of fill |
| 41 | 1 | kind of border |
| 42 | 4 | space between the lines of the fill |
| 46 | 4 | length of the fill's stitches, or number of clipboard points |
| 50 | 4 | angle of the fill, or its clipboard data or guides |
| 54 | 4 | width of the border |
| 58 | 4 | space between the lines of the border |
| 62 | 4 | length of the border's stitches |
| 66 | 2 | length of a picot |
| 68 | 4 | more attributes (version 2 from here on) |
| 72 | 16 | longest and shortest stitch for the fill, then for the border |
| 88 | 14 | settings for feathering or for a texture |
| 102 | 4 | first and last corner of a fill, 2 bytes each |
| 106 | 20 | underlay: space, stitch length, angle and indent, then the density at the end of a gradient |
| 126 | 1 | colour of the underlay |
| 127 | 1 | reserved |

## Open questions and notes

- libembroidery takes a step as 0.1 mm. ThrEd's own source has 1/6 mm.
- libembroidery's source gives bits 4 to 14 for the number of the shape, ThrEd4 has 4 to 13.

## Sources

- Date: no source
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [ThrEd4: tables of the format](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/Documents/THR-File-Format-V0.csv)
- [version 1](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/Documents/THR-File-Format-V1.csv)
- [version 2](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/Documents/THR-File-Format-V2.csv)
- [ThrEd4: `ThrEdTypes.h`](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/ThrEd4/ThrEdTypes.h)
- [`formHeader.h`](https://github.com/dgswilkins/ThrEd4/blob/fc20babc9afc209de97807bc35aab8fe088111be/ThrEd4/formHeader.h)
- [libembroidery: `format-thr.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-thr.c)
