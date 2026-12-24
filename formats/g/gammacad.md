---
id: gammacad
name: "GammaCAD drawing and symbol"
also_known_as: []
kinds: ["vector"]
extensions: ["gc1", "sym"]
mime_types: []
platforms: ["Windows"]
developers: ["Gamma Software"]
first_released: "~1992"
date_basis: "first copyright year in the text of version 3.00, which gives 1992 to 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gammaCAD"]
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# GammaCAD drawing and symbol

Drawings (`.gc1`) and symbols (`.sym`) from GammaCAD, a shareware CAD program for Windows. Both are the same format.

## How to recognise it

- Begins with `GammaCAD    1.10c`, `GammaCAD PRO 2.00b` or `GammaCAD PRO 3.00c31`
- Drawings that version 3.00 saves on Windows 95 are OLE compound files (`D0 CF 11 E0`), and the stream `Contents` begins with `GammaCAD PRO 3.00c95`. A search for the text at the start of a file misses these

## Versions and variants

| Text in the file | Written by | Layout |
|---|---|---|
| `1.10c` | 1.10, and most samples and symbols that came with later versions | records without lengths |
| `PRO 2.00b` | 2.02 | u16 lengths |
| `PRO 3.00c31` | samples that came with 3.00; perhaps its Windows 3.1 build | u32 lengths |
| `PRO 3.00c95` | 3.00 on Windows 95 | u32 lengths, in an OLE file |

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| GammaCAD (Windows, closed) | the original program. Version 3.00 opens all three versions and writes DXF, without fills and pictures |

## Documentation

None found about the file. The help of the program explains the program.

## Samples

- At least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=gammaCAD), many of them the same; nearly all are symbols that came with the program

## Original software

- GammaCAD 1.10 (1994), PRO 2.00 to 2.02 (1995 and 1996) and PRO 3.00 for Windows 95 (November 1996), all shareware, are on many of the discs in the same list, as `gcad110.zip`, `gcadp202.zip` and `gc95p300.zip`

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): what the program imports and exports

## Technical specification

No description was found. This was worked out from drawings made for the purpose in version 3.00, and from opening version 1.10 files in 3.00 and comparing the two. It was then checked with a second reader on 60 different samples and 20 of the drawings. All read to the last byte with no unknown record, every symbol that is placed is in the file, and the pictures look right. The program was run but not taken apart. Version 2 is known from samples only; there were two among the 60.

Numbers have the low byte first. Coordinates and sizes are f64, y points up, and angles are in radians, anticlockwise, unless it says otherwise. The length of a name includes the zero at its end.

### Versions 2 and 3

| Offset | Type | Meaning |
|---|---|---|
| 0 | 30 bytes | name and version, padded with spaces |
| 30 | u16 | length of the rest of the header; records start at 32 plus this |
| 32 | f64 | plot scale: units of the drawing to an inch of paper |
| 40 | 4 × f64 | view: left, bottom, right, top |
| 72 | 4 × f64 | extents; 1, 1, 0, 0 when empty |
| 104 | 2 × f64 | bottom left of the page |
| 120, 136 | 2 × f64 each | origin and step of the grid |
| 152 | byte | 1 when the grid is shown |
| 163 | u16 | numbers: 101 decimal, 102 scientific, 103 feet and inches |
| 165, 167 | u16 | decimal places; denominator of fractions |
| 170 | byte | 1 for a metric plot scale |

A record is its length (u16 in version 2, u32 in version 3), a u16 type, and its data. The length counts itself and the type.

| Type | Object | Data |
|---|---|---|
| 1 | line | common, line, x2, y2 |
| 2 | arc | common, line, start, end, radius; anticlockwise |
| 3 | placed symbol | common, u16 length, name, angle, x scale, y scale. A negative scale mirrors |
| 4 | start of a block | u16 length, name, base point x, y |
| 5 | start of a section | u16 length, `FONT` or `LAYER` |
| 6 | circle | common, line, radius |
| 7 | point | common, u16 kind, size. Kinds: 101 plus, 102 x, 103 circle, 104 square |
| 8 | text | below |
| 13, 14 | font, layer | below |
| 15 | value kept for DXF | u16 group code, u16 kind, value |
| 17, 18 | start and end of a list of these | skip |
| 19 | polyline | common, line, u16 1 when closed; its points follow |
| 20 | name of a list | u16 length, `VERTICES` |
| 21 | point of a polyline or fill | 6 bytes, x, y |
| 22 | fill | common, i16 kind; its own points follow |
| 25 | picture | common, u16 scaled, x2, y2, then a Windows DIB |
| 99 | end | none |

- **Common** is u16 layer, u32 colour (red, green, blue, 0), x, y
- **Line** is u16 line type, f64 width. Types: 0 solid, 1 dashes, 2 dots, 3 dash and dot, 4 dash and two dots
- Everything after a type 4 belongs to that block until the next one. The block `MAIN` is the drawing, and the others are symbols
- Fills: -1 solid, 0 horizontal, 1 vertical, 2 like `\`, 3 like `/`, 4 cross, 5 diagonal cross
- The base point of a symbol goes to the x, y of the placed symbol

**Text:** common, i16 font (-1 for the system font), f64 height, in version 3 f64 width factor (0 is normal), f64 angle, f64 turn of the letters, u16 justification, u16 length, letters. The justification is that of Windows: 0 left, 6 centre, 2 right, plus 0 top, 8 bottom, 24 baseline.

**Font:** u16 number, then a Windows `LOGFONT`, with 16-bit numbers in version 2 and 32-bit in version 3. Its height has no meaning; the text has its own.

**Layer:** byte flags, u16 number, u16 length, name, then what new objects on it get: u32 line colour, u16 line type, f64 width, i16 font, f64 text height, in version 3 f64 width factor, u32 text colour, f64 angle and f64 turn (in degrees here), u16 justification, u32 point colour, u16 point kind, f64 point size, u32 fill colour, i16 fill kind, f64 arrow size, f64 dimension offset. Flags: 4 shown, 8 locked, 16 printed.

Some things have no record of their own. An ellipse is an open polyline of 54 points. A dimension is lines, text and two placed symbols called `D_ARROW`, with nothing that ties them together.

### Version 1.10

The types 1 to 8 and the common part are the same, but there are no lengths.

- The name has 30 bytes, and the plot scale is the f64 at 30. The first block starts at 102
- Names of blocks and placed symbols take 9 bytes, without a length
- A placed symbol has the angle and one f64: the scale minus 1
- Text has no width factor. Its height is on paper, so multiply it by the plot scale
- Point kinds are 0 and 1, which 3.00 turns into 100 and 101
- `FONT` is the last section: its name and a zero, 4 zero bytes, then fonts of 54 bytes each to the end
- No layers, fills, polylines or pictures were seen

## Open questions and notes

- The end of the header, with the current layer, the printer and settings for the page, was only partly worked out
- Which way up the rows of a picture go: the one test drew it upside down, in Wine

## Sources

- Date and maker: the text files and help that come with version 3.00
- <https://discmaster.textfiles.com/search?format=gammaCAD>
- Own test drawings from version 3.00, December 2026
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `gammaCAD`
