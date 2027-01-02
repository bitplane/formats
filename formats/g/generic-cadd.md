---
id: generic-cadd
name: "Generic CADD"
also_known_as: []
kinds: ["vector"]
extensions: ["gcd", "dwg", "cmp", "fnt", "atb"]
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
needs: ["date"]
---

# Generic CADD

The drawing format of Generic CADD, a cheap design program for DOS by Generic Software. Autodesk bought the company in 1991, and its Landscape for DOS saves the same format, as version 6.1.1.

## How to recognise it

The text `GENERIC CADD Ver` at offset 6, after a byte that gives its length. Extension `.gcd` in version 6 and `.dwg` in version 5, though these are not AutoCAD drawings. Components (`.cmp`), fonts (`.fnt`) and attributes (`.atb`) that the program saves are the same records with the same header. [Giga Cad](../g/giga-cad.md) for the Commodore 64 also uses `.gcd`.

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

No description was found. This was first worked out from 16 files of versions 5.0 to 6.1.3. Then it was compared with some 200 drawings made in version 6.0.1 for this purpose and by Landscape, with the DXF that Landscape makes of its own drawings, with the program's screen, and with what it makes of a dimension when that's taken apart (`XP`). Files written from this description open in 6.0.1, look right there, and are saved again with the same records.

Numbers have the low byte first. Lengths are 4-byte floats, y points up. Turns of placed things are in degrees.

### File

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of header: 1, 2 or 3 |
| 1 | 2 | **length of the header**, which is where the records start |
| 3 | 2 | 0 |
| 5 | 1 | length of the text |
| 6 | | the text, then zeros up to offset 40 |
| 0x42 | 4 | number of records, with the last one |
| 0x46 | 16 | left, right, bottom and top of the drawing. "Zoom all" goes by these and doesn't look at the objects |
| 0x57 | 2 | length of the settings: the header less 0x61 |
| 0x59 | 2 | where the settings start: 0x61 |
| 0x5D | | `DWG` with its length before it |
| 0x61 | | settings |

**A new file needs the three before the settings.** Without `DWG` nothing is loaded, and without the two numbers the program ignores all the settings. In version 5.0 the header is shorter (539 to 743 bytes), and the settings are the same as far as they go.

| Offset | Type | Setting |
|---|---|---|
| 0x64 | u16 | unit: 1 inches, 2 feet, 3 mm, 4 cm, 5 m, 6 feet and inches |
| 0x66 | f32 | how many of it in an inch |
| 0x78 | 4 f32 | the last view: left, bottom, right, top, or all 0 |
| 0x88 | u8 | 1 for metric |
| 0x90 | text | sign of the unit |
| 0xB0 | u8 | layer in use |
| 0x140 | f32 | scale of the line types |
| 0x158 | text | font for dimensions. It has to be one that the program has |
| 0x1EC | text | font for texts |

**The coordinates are always in inches,** whatever the unit says. The unit is for what's typed, shown and written on dimensions.

After the header the whole file is **records of 10 bytes**. The last one is all zeros. Records are counted from 1, and some fields give the number of a record.

Each object is a head and then its items, one record each.

| Byte of the head | Size | Meaning |
|---|---|---|
| 0 | 2 | 0, which marks a head |
| 2 | 1 | type |
| 3 | 1 | layer |
| 4 | 1 | the number of the component that it is part of, counted from 1 in the order they are defined, or 0 |
| 5 | 1 | colour. The low four bits are the 16 colours of a PC |
| 6 | 1 | line type, below |
| 7 | 1 | line width in dots, where 0 is 1 too. It starts again at 32 |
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
| 12 | ellipse | 4: the ends of one axis, then of the other |
| 13 | curve through its points | 3 or more |
| 14 | Bézier curve | 4: end, two handles, end |
| 20 to 21 | character of a font | below |
| 22 | one character, placed | 5: x, y; width, height; angle; font name and character; u16 character and u32 record of its definition |
| 24 | text | below |
| 30 to 31 | component: a symbol | below |
| 32 | component, placed | 5: x, y; scale across and up; angle; name; mostly 0 |
| 40 to 41, 50 to 51 | edges of a fill (40) or a hatching (50) | below |
| 42, 52 | fill (42) or hatching (52), placed | 4: x, y; scales; angle, and its number again as a float; u16 number and u32 record of the definition |
| 53 | one line of a hatching | 3: pattern; the ends |
| 62 | dimension of a length | 17 or more, below |
| 63 | of an angle | the same |
| 64 | of a radius | the same |
| 65 | of a diameter | the same |
| 66 | leader: an arrow with text | 8 or more, below |
| 70 to 71 | attributes of a component | the values it starts with |
| 72, 73 | attribute, placed | 8 or more: x, y; scale; angle; spacing; component name; three more; then the name and value of the attribute |
| 100 | named view | 4: two corners; the name, in two items |
| 102 | name of a layer | 1: the name. The layer is in the head |

Coordinates of a curve (13) are only its points. The program draws pieces of Béziers through them.

**Line types.** 0 is a plain line. 1 to 9 are patterns that keep their length on the screen, about 36 dots. 10 and more are `10 * n + pattern`: the same patterns, n from 1 to 25 times the line scale long, in inches. Lengths are parts of the whole, as measured on the screen:

| Pattern | Dashes and gaps |
|---|---|
| 1 | .855 .145 |
| 2 | .651 .349 |
| 3 | .502 .498 |
| 4 | .353 .647 |
| 5 | .604 .198 dot .198 |
| 6 | .604 .145 .106 .145 |
| 7 | .604 .131 dot .134 dot .131 |
| 8 | .604 .077 .084 .074 .084 .077 |
| 9 | dots, .1 apart |

**Definitions.** A start record, the objects inside, and an end record of the next type. The objects have their own coordinates.

| Type | Items of the start |
|---|---|
| 20 | u32 0, u16 left edge and u16 right edge of the character in 1/10000 of its size; the name; record of the end |
| 30 | origin; the name; record of the end |
| 40, 50 | u32 number of edges in place of the item's number, u16 0, and the definition's own number as a float; record of the end |
| 21, 31, 41, 51 | one item: record of the start |

A fill or hatching has lines, arcs, circles and curves as its edges, loop after loop. A loop inside another is a hole. The first edge of a loop may run backwards. The lines of a hatching are in its definition too, as type 53, after the edges, and are all drawn in the colour of the 52.

**Components in components.** The program multiplies the scales and adds up the angles. So a turned component in one that is stretched or mirrored isn't where geometry says it should be. Up to 255 definitions fit. With more, the program drops the rest. Names have up to 8 characters in capitals.

Record numbers are often out of date, as if the program worked them out again on loading. **Go by the names:** each of the 1,716 characters and components placed in the samples has a definition with its name in the same file, and each of the 99 fills has one with its number.

**Characters.** A font is not a file apart: the drawing holds the characters it uses. Each is a definition whose name is the font's name and the character, such as `MAINx` or `ARCHITEKl`, drawn from lines and curves 1 high.

**Text (24):**

| Item | Meaning |
|---|---|
| 1 | u16 number of characters; x, y |
| 2 | two letters for the alignment: `L` or `C` for left or centre, then `P` for letters as wide as they are, or `M` for all of them one width apart; width and height of the characters |
| 3 | angle and slant in degrees. **In place of its number the item has how many items the characters take up**, and with a wrong one the program spoils the letters when it saves |
| 4 | space between characters, times the width; length of the longest line |
| 5 | font name |
| 6 | space between lines, times the height, usually 1.5 |
| then | the text, 10 characters to an item, with a zero after it. `0D` starts a new line |
| then | the records of the characters' definitions, as floats, two to an item |
| last two, number `7FFE` | size of the box around the text; its place |

The next character comes after the right edge less the left edge of this one, plus the space. The length worked out like this agrees with the length in item 4 to within 2% for 265 of 308 texts. The others include texts that seem to have an old length.

**Dimensions (62 to 65):** lengths are in inches, and the angles of arrows and lines in radians. An angle is measured against the clock.

| Item | Meaning |
|---|---|
| 1 to 3 | what's measured. 62: the two points. 63: the two ends, then the corner. 64 and 65: the centre and a point on the circle |
| 4 | how far the text was moved |
| 5, 6 | lower left and upper right corner of the whole |
| 7 | angle of the line, for 63 to where the text is; distance of the line from what's measured. 63: its radius. 64 and 65: how far it goes past the circle, and less than 0 for a line inside |
| 8 | distance from what's measured to the lines from it; height of the text |
| 9 | angle of the sides of the arrows; their length |
| 10 | how far the outer lines go past the dimension line, and how long they are before it |
| 11 | tolerances: less, more |
| 12 | how far the text is above the line; angle of a turned dimension |
| 13 | gap between text and line; space between letters, in heights |
| 14 | bytes 2 to 9 of the record: fractions, 0, outer lines start at what's measured, text in the line, 0, arrows outside, 0, no sign for the unit |
| 15 | bytes 2 to 9: first arrow, second arrow, first outer line, second outer line, line, text, direction, kind of arrow |
| 16 | bytes 2 to 9: tolerance, unit, 0, decimals or the lower part of a fraction, 3, length of the words, line on the other side, own words |
| 17 | `P` or `M` as for texts |
| 18 on | the words to show instead, 8 characters to an item, ending with `0D` |

- Direction: 0 turned by the angle in item 12, 1 along the two points, 2 level, 3 upright.
- Arrows: 0 hollow, 1 filled, 2 open, 3 filled with a notch, 4 slash, 5 circle.
- Tolerance: 1 the two limits above each other, 2 more and less above each other, 3 `±`.
- The line is at item 7 past the further of the two points. An angle goes to the side that has the angle in item 7.
- The text isn't in the file unless it was typed. Up to 6 decimals are written. 7 and from 9 on are written as 2, and 8 as 1. An angle with unit 1 is written as degrees, minutes and seconds, `45:30:0`, and with others as decimal degrees.
- The text of a length is above the middle of the line by item 12. In the line, that's cut where the text is, unless the text was moved off it or there's no room.
- The text of a radius or diameter goes along it. Outside it follows the end of the line. Inside, it's in the middle of the radius, or in the centre for a diameter.
- The text of an angle is level, and the arc is left out behind it.

**Leader (66):** items 1 and 2 the tip of the arrow and the corner, 3 and 4 the corners of the whole with 5 as length of the level part and gap to the text, 6 angle of the sides of the arrow and height of the text, 7 length of the arrow and space between letters. The next has the kind of arrow, 1 for a text on the right, the length of the words, and `P` or `M`. The words follow.

**Hatching (53):** in the first item, byte 3 is the gap, byte 4 the dash, and the scale is a float at 6. The ends are those of whole lines. A dash is its number divided by the scale, in inches, and so is a gap. They begin with a dash at the **second** end, and are whole up to there. An end that is only just reached gets no dash.

### Limits

The program has 256 layers. Components, its name for symbols, can carry attributes, whose names have up to 12 characters ([read-me](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME)).

## Open questions and notes

- Most other settings in the header, such as the grid and the printer.
- Versions before 5.0 weren't seen, and versions 5.0 and 6.1.3 weren't run.

## Sources

- Date limit: a sample from August 1988 on [DiscMaster](https://discmaster.textfiles.com/search?format=genericCADD)
- [`READ.ME` of version 6.1](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME)
- [archive.org: Generic CADD 6](https://archive.org/details/CADD6) (catalogue entry)
