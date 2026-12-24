---
id: tcw-turbocad-windows
name: "TCW (TurboCAD Windows)"
also_known_as: []
kinds: ["vector"]
extensions: ["tcw"]
mime_types: []
platforms: ["Windows"]
developers: ["IMSI"]
first_released: "~1994"
date_basis: "estimate, with a sourced limit of >=1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["turboCADDrawing"]
opened_by: "AI-written decoder only"
status: researched
needs: ["date", "documentation"]
---

# TCW (TurboCAD Windows)

A drawing from TurboCAD for Windows, a program for technical drawings.

## How to recognise it

| Version | Start of the file |
|---|---|
| 1 | `TurboCAD` |
| 3 | `D0 CF 11 E0 A1 B1 1A E1` (an OLE2 file) |

From TrID.

## Versions and variants

The layout changed between versions 1 and 3; see above. KeyCAD Deluxe for Windows uses the same kind of OLE2 file, with the extension `.kcw`; drawings found on its CD have the same layout inside. Versions 3 to 7 share one layout, with larger numbers from version 6 on.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: files in an OLE2 container only: lines, filled shapes, circles, arcs and text; older files that begin "TurboCAD" come out empty; no notes file and no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: turboCADDrawing](https://sembiance.com/fileFormatSamples/image/turboCADDrawing/)
- 200 or more on [DiscMaster](https://discmaster.textfiles.com/search?format=turboCADDrawing), most of them from a CD of symbols of 1995

## Original software

- [TurboCAD Designer 1.0](https://archive.org/details/tcw-1-designr) (1994) for Windows, on archive.org

TurboCAD is still sold. It saves drawings as DXF and DWG, [also many at a time](https://help.imsidesign.com/?p=63715).

## Related formats

None known.

## Technical specification

This is the OLE2 file of versions 3 to 7. The layout was worked out from 22 files and checked by reading the drawing of all 22 to the mark at its end, which is nine bytes before the end of the stream every time. The pictures look right, among them a floor plan, elevations of a house and sections of valves. The start of the stream, before the blocks, was not taken apart. The older files that begin `TurboCAD` were not studied.

The drawing is in the stream `Contents`. Numbers have the low byte first. The u16 at 7 is the layout, and the names come from the two other streams, `SummaryInformation` and `VersionInfo`:

| u16 at 7 | Written by |
|---|---|
| 0x0270 | TurboCAD 3 |
| 0x0280 | TurboCAD, version not given, and KeyCAD |
| 0x0300 | TurboCAD 5 |
| 0x0310 | TurboCAD 6 |
| 0x0320 | TurboCAD 7 |

The u32 at 15 is the next free number for an object, or higher.

### Properties

Everything is a list of properties: u8 which one, u8 type, value.

| Type | Value |
|---|---|
| 0x00 | none |
| 0x01 | u8 length, text |
| 0x05, 0x06, 0x1B, 0x07 | u8, u16, u16, i32 |
| 0x08, 0x0A, 0x03 | f32 or four bytes |
| 0x0D | four f32: a frame |
| 0x10 | a point: two f32, or two f64 from layout 0x0310 on |
| 0x11 | three numbers of the same size |

0x15 and 0x16, without a type, open and close an object. 0xFF ends the drawing. **A property stays in force until it is given again**, also for the objects after this one, so a reader has to keep all of them and copy them when an object opens.

| Property | Meaning |
|---|---|
| 0x0C | kind of object |
| 0x0E | flags |
| 0x17 | number of the object |
| 0x01 | layer, by name |
| 0x02 | colour: red, green, blue and 0, or a negative number, not worked out |
| 0x03 | width |
| 0x04 | line style, by name |
| 0x0B | the tool that made it, such as `TCW25DblLine` |
| 0x0F | text, or the name of a group |
| 0x10 | kind of the next points |
| 0x12 | name of the block, or data of a tool |
| 0x13 | a point, inside the object |
| 0x14 | a frame around the object |
| 0x19 | font |
| 0x2C | the scale of a frame on paper, as text |

After property 0x12 with a text comes one more value without a number of its own, type 0x05, and after 0x2C one of type 0x06. Property 0x12 with type 0x07 holds other data: a length and that many bytes, or a number of entries when the data are AutoCAD's extended data. Each entry is 0x06, u16 code, 0x06, u16 length and the text; with length 0, one byte and four bytes of value.

### Objects

| Kind | Object | Points |
|---|---|---|
| 1 | the whole drawing or sheet | none |
| 2 | circle or arc | centre, start, end, and a point a quarter turn on from the start; runs anticlockwise; a circle when start and end are the same |
| 4 | frame on a sheet that shows the drawing | its corners; the layers it shows by name; scale; the point in its middle |
| 5 | contents of a block | none, but objects inside |
| 6 | text | place, a point one text height above it, its frame |
| 7 | group | none, but objects inside |
| 11 | line or outline | its points |
| 14 | data of a tool | none |
| 16 | hatching | none; data as above |
| 17 | placed block | origin, end of the x side, end of the y side, and one point with three numbers |

Bit 0 of the kind of a point says that a line is drawn to it from the point before; without it a new line begins. Files that never set property 0x10 have lines between all points.

A double line and a dimension are outlines whose points are the ones the user gave. Inside come an object of kind 14 with the settings of the tool, and objects of the tool `Internal`, which are the finished lines and text.

### Sections

A section is u8 which, u32 number of entries, then the entries. 0x09 are the blocks: each is property 0x01 with the name, then an object. 0x0A is the drawing on paper and 0x07 the drawing itself; in files of layouts 0x0270 and 0x0280 the drawing is in 0x0A.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TurboCAD>
- [dexvert: `bin/vibe2svg/turboCADDrawing/turboCADDrawing.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/turboCADDrawing/turboCADDrawing.py)
- <https://archive.org/details/tcw-1-designr>
- <https://help.imsidesign.com/?p=63715>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
