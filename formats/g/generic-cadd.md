---
id: generic-cadd
name: "Generic CADD"
also_known_as: []
kinds: ["vector"]
extensions: ["gcd", "dwg"]
mime_types: []
platforms: ["DOS"]
developers: ["Generic Software", "Autodesk"]
first_released: "~1985"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["genericCADD"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions"]
---

# Generic CADD

The drawing format of Generic CADD, a cheap design program for DOS by Generic Software. Autodesk bought the company in 1991.

## How to recognise it

The text `GENERIC CADD Ver` at offset 6, after a byte that gives its length. Extension `.gcd` in version 6 and `.dwg` in version 5, though these are not AutoCAD drawings. [Giga Cad](../g/giga-cad.md) for the Commodore 64 also uses `.gcd`.

## Versions and variants

| First bytes | Text | Extension |
|---|---|---|
| `01 1B 02`, `01 26 02`, `01 2E 02`, `01 E7 02` | `GENERIC CADD Version 5.0`, then more text such as `b5.1 9-04-90` | `.dwg` |
| `02 1B 07` | `GENERIC CADD Version 6.0` | `.gcd` |
| `03 EA 04` | `GENERIC CADD Ver 6.0`, `6.0.1`, `6.0.3`, `6.1`, `6.1.3` | `.gcd` |

These are from 16 samples. The first byte goes up with the version. The next two are the length of the header. The objects have the same layout in all of them, except for one count, below. Version 6 of the program is from 1992.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| General CADD (Windows, commercial) | the successor: reads the files and saves them as DWG and DXF |
| Generic CADD 6.1 (DOS, commercial) | the original program. Its tool `ACADCVT` converts to and from AutoCAD's DWG and DXF ([read-me](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME)) |

## Documentation

- [`READ.ME` of version 6.1](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME): corrections to the manual; nothing on the file

## Samples

- 145 files on [DiscMaster](https://discmaster.textfiles.com/search?format=genericCADD), dated 1988 to 1997

## Original software

- [Generic CADD 6](https://archive.org/details/CADD6) (1992), DOS, archive.org; writes the format
- [Limited demo of version 6.0](https://archive.org/details/Autodesk.Generic.CADD.v6.0.Limited.Demo.Version-31713-PN.75592D1-DOS-5.25HD) (1992), DOS, archive.org

## Related formats

None recorded yet.

## Technical specification

No description was found. This was worked out from 16 files of versions 5.0 to 6.1.3; the program was neither run nor taken apart. All 16 can be read to the end, and the drawings look right: plans of houses and offices, machine parts, a pipe diagram and title sheets.

Numbers have the low byte first. Lengths are 4-byte floats, y points up. Turns of placed things are in degrees.

### File

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of header: 1, 2 or 3 |
| 1 | 2 | **length of the header**, which is where the records start |
| 3 | 2 | 0 |
| 5 | 1 | length of the text |
| 6 | | the text, then zeros up to offset 40 |
| 40 | | settings, not worked out. They include the names of the current font and fill pattern |

After the header the whole file is **records of 10 bytes**. The last one is all zeros. Records are counted from 1, and some fields give the number of a record.

Each object is a head and then its items, one record each.

| Byte of the head | Size | Meaning |
|---|---|---|
| 0 | 2 | 0, which marks a head |
| 2 | 1 | type |
| 3 | 1 | layer |
| 4 | 1 | line style |
| 5 | 1 | colour. The low four bits are the 16 colours of a PC |
| 6 | 1 | not known; 0 in most objects |
| 7 | 1 | line width. In type 32, mostly the number of the component, counted from 1 in the order they are defined (282 of 314) |
| 8 | 2 | number of items |

An item is a u16 number, which counts from 1, and 8 bytes. In most items the 8 bytes are two floats, such as x and y. Names are a length byte and the characters, in 9 bytes with the rest zero. They fill the first byte of the item too, so an item with a name has no number.

**The count can be 2 too high.** In some files of version 5.0 the types 32, 42 and 52 do that. Always read 5 items for 22 and 32, and 4 for 42 and 52.

### Objects

| Type | Object | Items |
|---|---|---|
| 1 | point | 1: x, y |
| 2 | line | 2: the ends |
| 10 | circle | 2: centre, a point on it |
| 11 | arc | 3: start, a point between, end |
| 13 | curve through its points | 3 or more |
| 14 | Bézier curve | 4: end, two handles, end |
| 20 to 21 | character of a font | below |
| 22 | one character, placed | 5: x, y; width, height; angle; font name and character; u16 character and u32 record of its definition |
| 24 | text | below |
| 30 to 31 | component: a symbol | below |
| 32 | component, placed | 5: x, y; scale across and up; angle; name; mostly 0 |
| 40 to 41, 50 to 51 | hatching or fill | below |
| 42, 52 | hatching or fill, placed | 4: x, y; scales; angle, and its number again as a float; u16 number and u32 record of the definition |
| 53 | one line of a hatching | 3: pattern; the ends |
| 62 | straight dimension | 17 or 18, below |
| 63 | dimension, probably of an angle | 17 |
| 64 | not known | |
| 66 | leader: an arrow with text | 7 or more: the first two points are probably the corners of the whole |
| 70 to 71 | attributes of a component | the values it starts with |
| 72, 73 | attribute, placed | 8 or more: x, y; scale; angle; spacing; component name; three more; then the name and value of the attribute |
| 100 | named view | 4: two corners; the name, in two items |
| 102 | name of a layer | 1: the name. The layer is in the head |

The names of the types 1, 40 to 53, 63, 66 and 70 to 73 come from how they are used in the files, and are less certain than the others. How the curve of type 13 is rounded is not known; a Catmull-Rom spline gave good pictures.

**Definitions.** A start record, the objects inside, and an end record of the next type. The objects have their own coordinates.

| Type | Items of the start |
|---|---|
| 20 | u32 0, u16 left edge and u16 right edge of the character in 1/10000 of its size; the name; record of the end |
| 30 | origin; the name; record of the end |
| 40, 50 | u16, not known, and the number as a float; record of the end |
| 21, 31, 41, 51 | one item: record of the start |

Record numbers are often out of date, as if the program worked them out again on loading. **Go by the names:** each of the 1,716 characters and components placed in the samples has a definition with its name in the same file, and each of the 99 fills has one with its number.

**Characters.** A font is not a file apart: the drawing holds the characters it uses. Each is a definition whose name is the font's name and the character, such as `MAINx` or `ARCHITEKl`, drawn from lines and curves 1 high.

**Text (24):**

| Item | Meaning |
|---|---|
| 1 | u16 number of characters; x, y |
| 2 | two letters for the alignment: `L` or `C` for left or centre, then `P` or `M`, where `M` seems to be the middle of the height; width and height of the characters |
| 3 | angle |
| 4 | space between characters, times the width; length of the longest line |
| 5 | font name |
| 6 | space between lines, times the height, usually 1.5 |
| then | the text, 10 characters to an item, with a zero after it. `0D` starts a new line |
| then | the records of the characters' definitions, as floats, two to an item |
| last two, number `7FFE` | size of the box around the text; its place |

The next character comes after the right edge less the left edge of this one, plus the space. The length worked out like this agrees with the length in item 4 to within 2% for 265 of 308 texts. The others include texts that seem to have an old length.

**Straight dimension (62):**

| Item | Meaning |
|---|---|
| 1, 2 | the points measured |
| 5, 6 | lower left and upper right corner of the whole |
| 7 | angle in radians, and length of the text |
| 8 | how far the outer lines go past the dimension line; not known |
| others | not worked out. They hold the size, slant and font of the text, and the arrows |

The dimension line has no place of its own that holds in every version. It can be worked out: take the side of the box that is further from the measured points, and go back by item 8.

**Hatching (53):** the first item has a u16 pattern-line number in its high byte, another number, and the scale as a float. The ends are those of whole lines. The dashes that make up the pattern are not in the file, so a dashed pattern such as grass comes out as a dense mesh if the lines are drawn whole.

### Limits

The program has 256 layers. Components, its name for symbols, can carry attributes, whose names have up to 12 characters ([read-me](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME)).

## Open questions and notes

- Settings in the header, the unit of the drawing among them, are not worked out.
- Not worked out: the arrows and text of dimensions and leaders, and the head's byte 6.
- Nothing was compared with the program's own screen or its DXF export.

## Sources

- Date limit: a sample from August 1988 on [DiscMaster](https://discmaster.textfiles.com/search?format=genericCADD)
- [`READ.ME` of version 6.1](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME)
- <https://www.file-extensions.org/extension/gcd>
- <https://archive.org/details/CADD6>
- [archive.org: Generic CADD 6](https://archive.org/details/CADD6) (catalogue entry)
