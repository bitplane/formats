---
id: sprint-layout
name: "Sprint-Layout circuit board"
also_known_as: ["LAY", "LAY6", "Sprint-Layout macro"]
kinds: ["vector"]
extensions: ["lay", "lay6", "lmk"]
mime_types: []
platforms: ["Windows"]
developers: ["ABACOM"]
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
needs: ["date", "documentation"]
---

# Sprint-Layout circuit board

Drawings of circuit boards from ABACOM's program Sprint-Layout. A file holds one or more boards, each with its tracks, pads, copper areas and text on up to seven layers. A macro file holds one part for the library.

## How to recognise it

The first byte is the version, from 0 to 6, and the next three are `33 AA FF`. Boards have the extension `.lay` or `.lay6`, macros `.lmk`. The start is the same for both.

## Versions and variants

| Version byte | What differs |
|---|---|
| 0 to 2 | one board, no count of boards; 16-bit coordinates; text and copper layers numbered differently |
| 3 | several boards; 32-bit coordinates |
| 4 | adds details about the project at the end of the file |
| 5 | coordinates are floating-point numbers; much larger board header |
| 6 | `.lay6`; coordinates count in a finer unit; parts carry data for placing machines |

## What opens it

| Program | What it does |
|---|---|
| [KiCad](https://www.kicad.org/) (development source) | imports boards and macros |
| [xlay](https://github.com/sergey-raevskiy/xlay) (open source) | reads version 6 boards; a page in the project shows them in a browser |
| [lay6-viewer](https://github.com/musawirali/lay6-viewer) (one of its three commits names Claude as co-author) and [lay6.js](https://github.com/MVRer/lay6.js) (open source) | show version 6 boards in a browser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None from ABACOM found. KiCad has a machine-readable description for version 5 and 6 files:

- [KiCad: `sprint_layout.ksy`](https://github.com/KiCad/kicad-source-mirror/blob/a4429efdb062ab35b4b6c2e3b5d64e8c45832588/pcbnew/pcb_io/sprint_layout/sprint_layout.ksy): boards
- [KiCad: `sprint_layout_lmk.ksy`](https://github.com/KiCad/kicad-source-mirror/blob/a4429efdb062ab35b4b6c2e3b5d64e8c45832588/pcbnew/pcb_io/sprint_layout/sprint_layout_lmk.ksy): macros
- [KiCad: `sprint_layout_parser.cpp`](https://github.com/KiCad/kicad-source-mirror/blob/a4429efdb062ab35b4b6c2e3b5d64e8c45832588/pcbnew/pcb_io/sprint_layout/sprint_layout_parser.cpp): the reader, which also covers the older versions
- [xlay: `lay6.h`](https://github.com/sergey-raevskiy/xlay/blob/3a47985238afcf6662558365790fa89500bc6e1e/xlay/lay6.h): an independent and earlier reading of version 6

## Samples

- [xlay](https://github.com/sergey-raevskiy/xlay/tree/3a47985238afcf6662558365790fa89500bc6e1e/js): two version 6 boards, `test1.lay6` and `test2.lay6`

## Original software

- [ABACOM: Sprint-Layout 6.0](https://www.electronic-software-shop.com/lng/en/electronic-software/sprint-layout-60.html): on sale, with a free viewer and a demo version

## Related formats

- [Gerber](../g/gerber-format.md): what the program writes for the factory

## Technical specification

All numbers are little-endian. After the 4 bytes at the start, files from version 3 on give the number of boards (4 bytes, at most 100). Each board then has a header, a number of objects, the objects, and a list of connections. A macro has only the number of objects and the objects.

Where a text has a fixed place, a byte with its length comes first. The rest of the place is padding. Letters are in a Windows code page. The file does not say which, and KiCad guesses between 1251 and 1252.

### Coordinates

They are 16-bit whole numbers before version 3, 32-bit whole numbers in 3 and 4, and 32-bit floats from 5 on. The unit is 1/10,000 mm in version 6. KiCad takes 1/100 mm for the older ones, and its note says only that they seem to use it. Y points up.

### Board header, version 5 and 6

| Size | Meaning |
|---|---|
| 1 + 30 | name |
| 4 | not known |
| 4, 4 | width and height |
| 7 | for each layer, whether it has a ground plane |
| 8, 8 | grid and zoom, as doubles |
| 4, 4 | place of the view |
| 4 | active layer, with padding |
| 7 | for each layer, whether it is shown |
| 2 | whether a scanned picture is shown on the top and on the bottom |
| 1 + 200, twice | paths of the scanned pictures |
| 24 | resolution and shift of the scanned pictures |
| 8 | not known |
| 4, 4 | centre |
| 1 | whether the board has inner layers |

Older versions have less. Up to version 2 there are only width and height. Version 3 and 4 have the name, the size and the ground planes, but much of what follows is not understood.

### Objects

Each begins with a type:

| Type | Object |
|---|---|
| 1 | straight line between two points |
| 2 | pad with a hole |
| 3 | text in outlines |
| 4 | polygon |
| 5 | circle or arc |
| 6 | line |
| 7 | text in strokes |
| 8 | pad without a hole |

Then come the place (x, y), an outer and an inner size, a line width, one unused byte, the layer and a shape. In a circle the line width holds the end angle, and the line is as wide as the outer size minus the inner. In a type 1 line the two sizes are the x and y of its other end. Layers are 1 top copper, 2 top print, 3 bottom copper, 4 bottom print, 5 and 6 inner copper, 7 outline. In versions 0 to 2 the two copper sides change places. Pad shapes are 1 round, 2 octagon, 3 square, 4 to 6 the same three stretched sideways, 7 to 9 stretched upwards.

Versions 5 and 6 go on with:

| Size | Meaning |
|---|---|
| 4 | not known |
| 2 | number of the part it belongs to |
| 1 | selected |
| 4 | start angle |
| 5 | not known |
| 1 | filled |
| 4 | distance kept to the ground plane |
| 5 | not known |
| 1, 1 | mirrored sideways, mirrored upwards |
| 1 | keep-out area |
| 4 | rotation |
| 1 | hole is plated |
| 1 | opening in the solder mask |
| 18 | not known |
| 4 + n, 4 + n | text and name, each with its length |

The strokes of a text are objects of their own, without those last two texts. Version 4 has a shorter form of this part, version 3 has 50 bytes and versions 0 to 2 have 35, mostly not understood.

After that part every version from 2 on has a list of groups. Then:

- Polygons and lines have a number of points and the points. From version 5 on pads have them too.
- Text in strokes has a number of objects and the objects.
- In version 6, a text with shape 1 carries data of the part: offset, how its centre is found, rotation, package, comment and whether it is to be placed.

### Connections and end

From version 3 on, the objects are followed by one list for each pad: a count and that many 4-byte numbers. KiCad calls them connections and skips them.

From version 4 on, the file ends with the number of the active board (4 bytes), the name of the project, its author and company (each 1 + 100 bytes), and a comment with a 4-byte length.

## Open questions and notes

- The KiCad authors name two other projects as the source of their knowledge, `xlay` and OpenBoardView. The layout in `xlay` was compared with KiCad's for version 6: the sizes and places agree. It reads the byte after the ground distance's 5 unknown bytes as the setting for heat relief around a pad, where KiCad has mirroring sideways. OpenBoardView no longer has a reader for these files.
- Angles of arcs in version 6 are in degrees or in thousandths of a degree, and nothing in the file says which. KiCad takes values above 1,000 to be thousandths.
- Many fields are not known, most of all in versions 3 and 4.

## Sources

- Date: no source
- [xlay: `lay6.h`](https://github.com/sergey-raevskiy/xlay/blob/3a47985238afcf6662558365790fa89500bc6e1e/xlay/lay6.h)
- [KiCad: `sprint_layout_parser.cpp`](https://github.com/KiCad/kicad-source-mirror/blob/a4429efdb062ab35b4b6c2e3b5d64e8c45832588/pcbnew/pcb_io/sprint_layout/sprint_layout_parser.cpp) and [`sprint_layout_parser.h`](https://github.com/KiCad/kicad-source-mirror/blob/a4429efdb062ab35b4b6c2e3b5d64e8c45832588/pcbnew/pcb_io/sprint_layout/sprint_layout_parser.h)
- [KiCad: `sprint_layout.ksy`](https://github.com/KiCad/kicad-source-mirror/blob/a4429efdb062ab35b4b6c2e3b5d64e8c45832588/pcbnew/pcb_io/sprint_layout/sprint_layout.ksy)
- [ABACOM: Sprint-Layout 6.0](https://www.electronic-software-shop.com/lng/en/electronic-software/sprint-layout-60.html)
