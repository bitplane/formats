---
id: drafix-windows-cad
name: "Drafix Windows CAD"
also_known_as: []
kinds: ["vector"]
extensions: ["cad", "slb", "hom", "por"]
mime_types: []
platforms: ["Windows"]
developers: ["Foresight Resources"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drafixWindowsCADDrawing"]
opened_by: "closed program only"
status: researched
needs: []
---

# Drafix Windows CAD

The drawing file of Drafix, a 2D CAD program for Windows by Foresight Resources.

## How to recognise it

Byte `0A`, four bytes for the length of the header, then `0B 03` and three digits for the version of the format. The header is a list of strings, and one of them is `Drafix Windows CAD`. Extension `.cad`; `.slb` for symbol libraries.

[AutoSketch](../a/autosketch.md) 5 and later start the same way, with a length of zero and a version from 401 up.

## Versions and variants

| Format version | Program version and date in the file | Numbers |
|---|---|---|
| 100 | 1.11, November 1990 | `FLOAT` |
| 200 | 2.0, 2 January 1992 | `DOUBLE` |
| 210 | 2.1, August and October 1993 | `DOUBLE` |
| 230 | 1.0, November 1993; 3.00, April 1994 | `DOUBLE` |
| 300 | 3.00, 29 June 1994; 3.01, February 1995 | `DOUBLE` |

These are from 17 samples on [DiscMaster](https://discmaster.textfiles.com/search?format=drafixWindowsCADDrawing), so other versions may exist. TrID also lists a portable drawing, `.por`.

The DOS program of 1986 came first; the first Windows version, 1.00, is dated 1989. Softdesk bought the maker, and QuickCAD 3.01 was the first program to come out of that ([ProQuest](https://www.proquest.com/docview/194301382)). Autodesk bought Softdesk in 1997 ([Mergr](https://mergr.com/autodesk-acquires-softdesk)).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Drafix (Windows, closed) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- At least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=drafixWindowsCADDrawing), dated 1989 to 1998; its search stops at 200

## Original software

- [Drafix 1.x and 2.x](https://winworldpc.com/product/drafix) at WinWorld; 16-bit Windows; writes the format
- [Drafix CAD Professional 3.0](https://archive.org/details/drafix-cad-professional-3.0) (1993) and [Drafix Quick CAD 3.01](https://archive.org/details/drafix_quick_cad_v3.01) on archive.org

## Related formats

- [Drafix 1 drawing](drafix-1-drawing.md): the earlier program for DOS and the Atari ST, a different format
- [AutoSketch](../a/autosketch.md): versions 5 and later have a similar header, and their version numbers carry on from these. The objects are close too: walls with a thickness on each side, openings and attributes are the same idea, stored differently

## Technical specification

Worked out from 17 files of versions 100 to 300; no description was found. Numbers have the low byte first. "Real" below means a 4-byte float in a `FLOAT` file and an 8-byte double in a `DOUBLE` file. Angles are in radians, anticlockwise, and y goes up.

### Header

Byte `0A`, the length of the whole header (32 bits), then a list of tags of one byte, each followed by a string with its length in one byte. A zero byte ends the list.

| Tag | Contents | Example |
|---|---|---|
| `0B` | version of the format | `230` |
| `13` | type of the coordinates | `FLOAT` or `DOUBLE` |
| `14` | type of the whole numbers | `SHORT` |
| `0C`, `0D` | version of the program, and its date | `3.00`, `June 29, 1994` |
| `0E` | program | `Drafix Windows CAD` |
| `0F` to `11` | machine, DOS and Windows version | `IBM PC` |
| `12` | copyright | `1989 Foresight Resources Corp.` |

### Blocks

A block is a tag of one byte, a 32-bit length that counts the tag and itself, and the contents. A block with tag 0 and length 0 ends a list of blocks.

| Tag | Contents |
|---|---|
| `28` | settings: a list of blocks, among them `29` (program settings), `2A` (layers) and `2B` (attributes) |
| `50` | the symbols: a list of `52` blocks |
| `52` | one symbol: name, description and keyword as strings, then flags and settings as in an object, then its objects and a zero byte |
| `64` | the drawing: a list of `C8` blocks |
| `C8` | one layer: its name, then its objects and a zero byte |

A drawing is the header, then `28`, `50` and `64`. A symbol library (`.slb`) is a row of small files, one for each symbol, each with its own header and `52` block. Where a symbol uses others, their `52` blocks follow under the same header.

A layer in `2A` is a byte (1 or 2), a 16-bit number, the name, a byte (2 or 4), three 16-bit numbers for colour, line style and line width, and a description string. A zero byte ends the list. In version 100 the name is 15 bytes, padded with zeros.

An attribute in `2B` is a byte for its number, the name, a type byte (1 text, 2 and 3 numbers), and two 16-bit numbers, the first its width. Version 100 is different and was not worked out.

### Objects

Every object starts the same way:

1. The tag, one byte
2. The name of its layer, as a string (versions 230 and 300 only)
3. A flags byte
4. If flag `02` is set: a mask byte, then a signed 16-bit number for each bit set in it, lowest bit first
5. If flag `04` is set: 16 bits of zero, the object's number (32 bits), a 16-bit count of attributes, and the attributes. Each is a name, a 16-bit type, a 16-bit width and its value as a string

| Bit in the mask | Setting |
|---|---|
| `01`, `02`, `04` | colour, line style, line width; -1 means the layer's own |
| `08` | not known; always 16 |
| `10` | depends on the object: see below |
| `20`, `40` | for polygons, probably fill pattern and fill colour |

The rest depends on the tag:

| Tag | Object | Contents |
|---|---|---|
| `65` | probably a marker | x, y; with flag `08` also width, height, angle and a zero, all reals; then a byte for the kind (0, 11, 12 or 13 seen) |
| `66` | line | x1, y1, x2, y2. With flag `10` the line is upright and x2 is left out; with flag `20` it is level and y2 is left out |
| `67` | arc | centre x, y, radius, start angle, angle swept |
| `68` | circle | centre x, y, radius |
| `69` | polygon or wall | see below |
| `6A` | text | x, y, letter width, letter height, angle and a zero; with flag `10` the angle again. Then the font's name in 32 bytes, 16 bits not known, a 16-bit length and the text. Lines end in CR LF, and a zero byte ends the text; both are in the length |
| `6C` | placed symbol | x, y; with flag `08` also scale in x, scale in y, angle and a zero; then the symbol's name as a string. A scale below zero mirrors it |
| `77` | dimension | see below |

Bytes after the end of a font's name are leftovers and mean nothing. In text, setting `10` is probably the alignment: 33, 18, 34 and 9 were seen.

### Polygons and walls

A 16-bit count of points; from version 230 on, 52 bytes that begin with setting `10` again and hold no coordinates; then x and y of each point.

Setting `10` is the kind: bit `01` closed, `02` filled, `20` a wall. Bit `0400` and `10` were seen but are not known. Without the setting it is an open line.

A wall has one entry after the points for each point, for the side that starts there. It is a mask byte and then what the mask says:

| Bit | Field |
|---|---|
| `01`, `02` | thickness of the wall to the left and to the right of the line, a double each |
| `08` | a 32-bit number, 1 in the samples seen; the side is an opening for a door or window |

A mask of 0 is a side that isn't there, such as after the last point of an open wall.

### Dimensions

Seen in versions 230 and 300. Setting `10` is 1 for a level and 2 for an upright dimension. The record is 196 bytes in version 230 and 210 in version 300, and then the text as a string, with `<>` for the measured length.

| Offset | Contents |
|---|---|
| 0 | font name with a zero byte, 4 zero bytes, a 16-bit number, 4 zero bytes, and a point |
| 32 | the two points measured, x and y each |
| 64 | position of the text, twice |
| 96 | angle of the text |
| 104 | width and height of the letters |

The rest, with sizes for the arrows and lines, was not worked out. The parts before offset 32 move with the length of the font's name, and a name of nine letters leaves only half of the first point's y.

### How this was checked

The reader needs every layer and symbol to end exactly on its last byte. All 143 layers and 244 of 245 symbols do; the last one is in a file that was cut short. The names of the layers match the list in `2A`, all 237 placed symbols have a definition, and no object number is used twice in a drawing. 673 of 784 arc ends meet another line's end when the last number is read as the angle swept, and 413 when it is read as an end angle. The drawings look right: floor plans, an office, a bolt and a spaceship. They were not compared with the program.

## Open questions and notes

- The program settings in `29`. In version 300 each is a 16-bit number, a 16-bit length and a value; before that only the number, in one byte
- The 52 extra bytes of a polygon, and the polygon kinds `10` and `0400`
- Dimensions before version 230, and other tags: only nine kinds of object were seen
- The portable drawing, `.por`, was not looked at

## Sources

- Date: <https://winworldpc.com/product/drafix>
- <https://winworldpc.com/product/drafix>
- [archive.org: Drafix CAD Professional 3.0](https://archive.org/details/drafix-cad-professional-3.0) (catalogue entry)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Drafix Windows CAD drawing)
- Samples on [DiscMaster](https://discmaster.textfiles.com/search?format=drafixWindowsCADDrawing)
