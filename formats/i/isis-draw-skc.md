---
id: isis-draw-skc
name: "ISIS/Draw sketch"
also_known_as: ["MDL sketch", "MDLSK"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["skc"]
mime_types: []
platforms: []
developers: ["MDL Information Systems"]
first_released: "unknown"
date_basis: "the sources give no year"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation"]
---

# ISIS/Draw sketch

Drawing of chemical structures and reactions made with ISIS/Draw by MDL. A file holds molecules with their atoms and bonds, and also arrows, text and lines around them. The same data go over the Windows clipboard.

## How to recognise it

A chain of small records. The first four bytes are 01 03 00 and a version number, 04 in the files that the two programs below write. The next record starts with 02 04 00.

## Versions and variants

- Version 4 is the only one described.
- On the clipboard the format is called `MDLSK`. The program that writes it is seen as `Native` there.
- [MDL Transportable Graphics Format](../m/mdl-tgf.md) has the same objects as text.

## What opens it

| Program | What it does |
|---|---|
| [OpenChemLib](https://github.com/Actelion/openchemlib) | Java library, reads and writes sketches |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Sketch.java](https://github.com/Actelion/openchemlib/blob/c792010101627bcc712226f2a90701dc72fe8602/src/main/java/com/actelion/research/util/Sketch.java), OpenChemLib's reader and writer. It lists the names of about 110 record types.
- [sketch.c](https://github.com/rdkit/ava-formake/blob/d05bee0382b8f4696b2b4b05b0038fb7d559520a/src/main/C/common/sketch.c), the writer in the Avalon toolkit of Novartis, in C.

## Samples

None recorded yet.

## Original software

ISIS/Draw by MDL Information Systems. The program lives on as BIOVIA Draw.

## Related formats

- [MDL Transportable Graphics Format](../m/mdl-tgf.md), the text form
- [ChemDraw drawing (CDX and CDXML)](../c/chemdraw-cdx-cdxml.md), the drawing format of ChemDraw

## Technical specification

Numbers are little-endian. Each record is:

| Size | |
|---|---|
| 1 | type |
| 2 | length: the data plus these two bytes |
| length - 2 | data |

A reader can skip a type that it does not know.

Lengths are in tenths of a point, 1/720 inch. The origin is the top left corner, y points down.

### Order

1. Type 1, version, one byte.
2. Type 2, number of objects, 2 bytes.
3. Defaults: type 88 pen colour and 89 fill colour (three bytes each), type 11 font.
4. The objects. Each starts with type 3 and is followed by its own records.
5. Type 20, end of the drawing, no data.

A font is one byte for the length of the name, the name, the size in tenths of a point in 2 bytes and one byte for the style.

### Objects

Type 3 has one byte with the kind of object:

| Kind | |
|---|---|
| 4 | line |
| 9 | text |
| 12 | molecule |
| 14 | arrow |
| 19 | chiral mark |
| 32 | bond |
| 33 | atom |

A molecule holds a drawing of its own: type 19 begins it, type 2 gives the number of objects, then come the atoms and bonds, and type 20 ends it. The objects in it count from 0, atoms and bonds together. Bonds name their atoms by this number.

### Records of any object

| Type | Data | |
|---|---|---|
| 5 | 1 byte | width of the pen |
| 8 | none | not filled |
| 13 | 4 x 2 bytes | left, top, right, bottom |
| 48 | 2 x 2 bytes, signed | in molecules and arrows: what comes before and after it in a reaction, -1 for none |
| 64 | text | name |
| 65 | text | comment |
| 84 | | style of the pen |
| 88, 89 | 3 bytes | colour of the pen, of the filling |

### Atoms

| Type | Data | |
|---|---|---|
| 22 | 2 x 4 bytes, floating point | x and y |
| 23 | 2 bytes, signed | element; 270 for a list of elements, 271 for all except those in the list |
| 24 | 1 byte, then 2 bytes each | number and elements of the list |
| 25 | text | alias |
| 26 | 2 bytes | number of the atom |
| 27 | 1 byte | charge plus 16 |
| 28 | 1 byte | radical: 1 singlet, 2 doublet, 3 triplet |
| 29 | 1 byte | 0 none, else difference of the mass plus 19 |
| 30 | 1 byte | valence |
| 96 | 2 bytes | number that ties the atom to one on the other side of a reaction |
| 232 | 1 byte, then text | length and symbol |

An atom without type and symbol is carbon.

### Bonds

| Type | Data | |
|---|---|---|
| 39 | 2 x 2 bytes | the two atoms |
| 40 | 1 byte | 1 single, 2 double, 3 triple, 4 aromatic, 5 single or double, 6 single or aromatic, 7 double or aromatic, 8 any |
| 41 | 1 byte | 1 up, 3 double bond with crossed lines, 4 up or down, 6 down |
| 42 | 1 byte | 1 in a ring, 2 in a chain |

### Arrows

Types 56 (direction), 57 (style), 220 (kind), 229 (size: two values of 2 bytes and two of 1 byte) and 230 (space between the lines).

### Text

Type 21:

| Size | |
|---|---|
| 2 | length again |
| 12 | not known |
| 2 | number of letters |
| 2 | not known |
| 2 | number of styles |
| 8 | not known; four bytes of it have to do with the outline |
| 32 | name of the font |
| 1 | style of the font |
| 2 | size of the font |
| 2 for each letter | the letter, then a number for its look |

### Types known by name

These come from OpenChemLib's table. The program does not use them.

| Types | |
|---|---|
| 4 | locked |
| 6, 7 | style and colour of the pen |
| 9, 10 | style and colour of the filling |
| 12 | parent |
| 14 | rectangle of the cut |
| 15 | rounding of a rectangle |
| 16, 205 | ends of an arc, points of an arc |
| 17, 18 | points of a polygon, polygon made smooth |
| 31 to 38, 53, 62, 63, 66, 78 to 80, 91, 98, 208, 223 to 225, 233, 235 | more about atoms |
| 43 to 47, 81, 82, 206, 207 | more about bonds |
| 49 to 52, 54, 55, 60, 61, 164, 202, 226 | groups and substituents |
| 58, 85 | data of the picture, "meta data" |
| 67 to 77, 83, 227, 228, 234, 236 | search in three dimensions |
| 231 | unit of the width of the pen |

## Open questions and notes

- The two sources are independent and agree. Neither is by MDL
- For the types known by name, only the names are certain. What their data mean is not described

## Sources

- [Sketch.java](https://github.com/Actelion/openchemlib/blob/c792010101627bcc712226f2a90701dc72fe8602/src/main/java/com/actelion/research/util/Sketch.java)
- [sketch.c](https://github.com/rdkit/ava-formake/blob/d05bee0382b8f4696b2b4b05b0038fb7d559520a/src/main/C/common/sketch.c)
