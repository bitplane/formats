---
id: cadvance-drawing
name: "CADVANCE drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["vwf", "bin"]
mime_types: []
platforms: ["DOS and Windows"]
developers: ["ISICAD", "F I T Inc."]
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cadvanceDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "original software"]
---

# CADVANCE drawing

Drawings from CADVANCE, a drawing program for building plans and technical drawings on DOS and Windows.

## How to recognise it

The file starts with the text `F I T, Inc.` and spaces. The second line starts with `CADVANCE drawing file version `. The extension is `.vwf`.

## Versions and variants

The version is written as text in the second line of the file. `8.00` and `2000.00E` were seen, in files saved in 1998 and 2000. Version 5.0 of the program, for Windows, was shown in June 1992.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| CADVANCE 5.0 (Windows, closed) | the original program. Reads and writes AutoCAD's DWG directly, and has a translator for DXF ([announcement](https://discmaster.textfiles.com/view/19845/2012.11.24.garbo.uwasa.fi.zip/garbo.uwasa.fi/pub/pc/garbo/pc/baker/bnew9206.zip/CADVANCE.TXT)) |

## Documentation

- [Announcement of version 5.0](https://discmaster.textfiles.com/view/19845/2012.11.24.garbo.uwasa.fi.zip/garbo.uwasa.fi/pub/pc/garbo/pc/baker/bnew9206.zip/CADVANCE.TXT) (1992)
- [CADVANCE User's Guide, volume 1](https://archive.org/details/bwb_S0-CCM-255) (1992), on archive.org; can be searched there, not read

## Samples

- 39 files on [DiscMaster](https://discmaster.textfiles.com/search?format=cadvanceDrawing), all from one disc and dated 2002
- TrID's definition was made from 33 files

## Original software

- CADVANCE; DOS, Windows
- Can export DWG and DXF
- An archive.org item with a similar name is Japanese circuit-board software

## Related formats

- [DWG](../d/dwg-autocad-drawing.md) and [DXF](../d/dxf-drawing-interchange-format.md): the ways in and out

## Technical specification

No description of the bytes was found. This was worked out from 39 files: 37 of version 2000.00E and 2 of version 8.00. The program was neither run nor taken apart.

What was checked in the 37 files of version 2000.00E:

- the sections and the 199,848 objects fill each file to its last byte
- every object is in a block with the same layer, and the lengths of the blocks add up
- all 7,519 members of groups are in the same file, and the sizes of all texts and lines agree with the counts in them
- the boxes stored with all lines and 3D faces are exactly the boxes of their points
- marked lengths such as `12'-6"` are the lengths of the lines beside them, 143 times in one drawing

30 drawings were drawn and looked at. One is a 3D model of a shop.

Numbers have the low byte first. Floats are 8 bytes. x points right and y up.

### Start of the file

| Offset | Meaning |
|---|---|
| 0 | text, lines end with `0D 0A`: `F I T, Inc.`, then `CADVANCE drawing file version 2000.00E`, `File name is: ` and `Update: ` with date, time and user. Spaces up to `1A` at 0x13F |
| 0x140 | u32 13245546; 13244246 in version 8.00 |
| 0x144 | u32 position and u32 length of each section |

In version 8.00 there is a u32 number of sections at 0x144. From 0x148 each has 16 bytes: u32 position, u32 length, u32 number, 4 bytes zero.

| Section | Contents |
|---|---|
| 0 | settings, 2678 bytes from 0x194 |
| 1 | layers |
| 2 | palette: 256 colours of red, green, blue |
| 3 | reference drawings |
| 4 | u32 positions of 42 texts, then the texts, each ending in 0 |
| 5 | objects |
| 6 | blocks |
| 7 | attached data |

The texts include the name of the drawing (7th), five fonts (8th to 12th), 16 line types (14th to 29th), the scale, such as `1:96`, both dates and the authors.

### Units

Positions are i32. Three settings give the size of a step:

| Offset | Meaning |
|---|---|
| 0xA38 | u32 steps in a unit, such as 8000 or 1000 |
| 0xB0E | u16 the unit: 1 inch, 3 foot, 4 metre, 6 millimetre. 2 was seen once and is an inch too |
| 0x91C | float: the scale, 96 for 1:96 |

### Layers

After 4 bytes there are 24 bytes for each of the 256 layers, then 256 names of 17 bytes, ending in 0. In the 24 bytes, the u16 at 10 is a colour or 0, and the u16 at 18 is 1 when the layer is shown. The u16 at 20 nearly always has the same value.

### Reference drawings

Another drawing can show through this one. Each entry has:

| Offset | Meaning |
|---|---|
| 0 | float: angle |
| 8 | float: scale |
| 16 | float: steps of this drawing divided by steps of the other one |
| 24 | 24 bytes, probably two points |
| 56 | u32 length of the path, with its 0 |
| 60 | path, then a u16 for each of the 256 layers: 0, 1 or 2 |

A title block made for 1:96 has scale 5 in a sheet of 1:480.

### Blocks

Objects are stored in blocks, and all objects of a block have the same layer and class. Section 6 has 8 bytes for each block: u16 class, u16 layer, u32 length in bytes. They cover section 5 in order.

### Objects

| Offset | Meaning |
|---|---|
| 0 | u32 number of the object, different for each |
| 4 | i32 smallest x, y; largest x, y |
| 28 | i32 x, y, z of the object |
| 48 | u16 type |
| 50 | u16 size, a multiple of 8 |
| 52 | u16 flags: 2, 18 or 34 |
| 56 | u16 colour |
| 58 | u16 line type |
| 60 | u16 probably the width of the line |
| 62 | u16 layer |
| 64 | u16 class: 0 is the drawing itself, 1000, 2000 and so on are parts of groups, 10000 and up are the 3D model |

Only objects of class 0, and the 3D ones, are drawn by themselves. The others are drawn when a group is placed.

| Type | Object | Data |
|---|---|---|
| 1 | line of one or more pieces | below |
| 3 | circle | i32 radius at 72 |
| 4 | arc, anticlockwise | i32 radius at 72; start x, y at 76; end x, y at 84. The ends can be a little off the circle |
| 5 | text | below |
| 6 | placed symbol | as 7. u16 length of the name at 128, name at 136 |
| 7 | placed group | three floats at 72: scale in x, y, z. Three floats at 96: angle in degrees, and two more. u32 number of the group at 120 |
| 8 | point | only x, y, z |
| 10 | group | u16 length of the name at 76; u16 count at 78; name at 80; then the u32 numbers of its members. Groups can hold placed groups |
| 12 | placed picture | as 7, but the number is that of an object of type 13 |
| 13 | attached data | u32 length at 84 and position in section 7 at 88; name of the maker at 96, `CADAUX` or `cv_assoc` |
| 101 | flat line or face in 3D | as 1, with the z at 36 |
| 102 | face in 3D | u32 number of corners at 72; u32 2 at 76; from 80 x, y, z of every corner but the first |

**Line:** the first point is the object's own x, y, z. u16 number of further points at 72; u16 length of a list at 74; the list at 76; then x, y, z of each further point, counted from the first one. If the list is there it has a byte for each point, filled up to a multiple of 4: 2 = draw to this point, 1 = move to it. So hatching is one object with gaps.

**Text:** u32 height at 72; i32 angle at 76, 655360 for a degree; u16 width in percent at 80; u16 4 left, 3 centred, 5 right at 82; u16 2 bottom, 3 middle at 84; u16 font, 0 to 4, at 86; u16 length with the 0 at 90; text at 92.

**Dimensions** have no type of their own. They are finished lines, arrows and texts.

**Attached data** of the maker `CADAUX` is a Windows metafile (WMF) from its 23rd byte on, or an OLE document after 4 bytes. Formatted text (RTF) is in the object itself and not in section 7.

## Open questions and notes

- Not known: the meaning of the colour numbers for certain (0 as the first colour of the palette gives pictures that look right), the flags, the two points of a reference drawing, most settings, and the data of `cv_assoc`.
- All samples are from two late versions. Files from the DOS program may be different.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (CADVANCE drawing)
- <https://www.file-extensions.org/extension/vwf>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `CADVANCE drawing`
- [Announcement of version 5.0](https://discmaster.textfiles.com/view/19845/2012.11.24.garbo.uwasa.fi.zip/garbo.uwasa.fi/pub/pc/garbo/pc/baker/bnew9206.zip/CADVANCE.TXT)
