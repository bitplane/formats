---
id: graphtec-gsd
name: "Graphtec GSD and GSP"
also_known_as: ["ROBO Master drawing"]
kinds: ["vector"]
extensions: ["gsd", "gsp"]
mime_types: []
platforms: ["Windows"]
developers: ["Graphtec"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Graphtec GSD and GSP

Drawings for cutting machines such as Craft ROBO, QuicKutz Silhouette and Wishblade, whose knife follows the lines and cuts them out. GSD holds shapes with lines, curves and text. GSP holds the finished commands for the machine.

## How to recognise it

- Both begin with the text `GRAPHTEC PRT&CUT`

## Versions and variants

- **GSD:** the drawing, saved by ROBO Master and the first Silhouette software
- **GSP:** the commands for the cutter. Silhouette Studio 5 can still save it
- **GST** also belongs to the family; no description was found

## What opens it

| Program | What it does |
|---|---|
| [Cutline](https://github.com/zoro11031/cutline) | reads GSD, except for text. Made with AI tools |
| [Silhouette Studio](https://www.silhouetteamerica.com/) | opens GSD and saves GSP; closed program, also in a free edition |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GSD](https://wiki.inkscape.org/wiki/GSD) in the Inkscape wiki, worked out from files of ROBO Master 5.10
- [file-formats.md](https://github.com/zoro11031/cutline/blob/edcf1c3b349bca678c0ac3d795922fdea8bfa321/docs/file-formats.md) and [gsd.py](https://github.com/zoro11031/cutline/blob/edcf1c3b349bca678c0ac3d795922fdea8bfa321/cutline/gsd.py), Cutline's description and reader. Made with AI tools; its authors checked it against 32 files
- [StencilCraft's notes](https://github.com/storytold/stencilcraft/blob/11e40181ab2faeaa18e273d09d1e03c352664a2e/docs/observations/silhouette-studio.md) about GSP, from files saved by Silhouette Studio. The repository has files for AI tools (`AGENTS.md`)

## Samples

None recorded yet.

## Original software

- Graphtec ROBO Master and versions of it for other sellers, such as QuicKutz

## Related formats

- [Silhouette Studio document](../s/silhouette-studio.md) is the later format of the same machines
- [HP-GL](../h/hp-gl.md) is the usual language of other cutting plotters

## Technical specification

### GSD

All numbers are little-endian. Lengths are in millimetres, with y upwards.

**Header, 128 bytes:** `GRAPHTEC PRT&CUT`, then at offset 16 a number that was 3 or 6 in the files seen, at 20 the number 1, then zeros.

**Records** follow without a gap:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | tag; its high byte is the group |
| 2 | 1 | kind of value |
| 3 | 1 | number of values |
| 4 | … | the values |

Kinds of value: 0 = none, the number of values is itself the value; 1, 2 and 3 = whole numbers of 1, 2 and 4 bytes; 4 = floating point number of 8 bytes; 5 = text.

| Tag (hex) | Meaning |
|---|---|
| 0301 | number of shapes |
| 0302, 0303 | lower left and upper right corner of the page |
| 0400 | start of a shape |
| 0401 | kind of shape: 0 line, 1 polyline, 4 arc of an ellipse, 5 spline curve, 6 text, 7 rectangle, 9 rounded rectangle |
| 0404 | colour of the line, red in the lowest byte |
| 040A | a point: ends of a line, corners of a rectangle, centre and longer axis of an arc |
| 040C | a point of a polyline: x, y and a third number that was always 0 |
| 040E, 0412, 0417 | control points, knots and degree of a curve; the degree was always 3 |
| 0414 | start and end of an arc in radians |
| 0415 | shorter axis of an arc divided by the longer one |
| 0416 | 1 for a closed polyline or a whole ellipse |
| 0440 to 0443 | corners of the surrounding box |
| 0444 | rotation in degrees. The coordinates are already turned |
| 0521 | a group |
| 0702, 0705, 0706 | line styles: how many, length of the dashes, length of the gaps |
| 0801 to 0826 | the cutter, the paper and the settings for cutting and printing, such as weed border, tiling and scaling |
| 0E00 to 0E10 | registration marks |
| 0F00 to 0F04 | the grid on the screen |
| 1000 | end of the file |

Arcs run anticlockwise. A rounded rectangle is followed by four arcs for its corners, which the number of shapes leaves out.

### GSP

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `GRAPHTEC PRT&CUT` |
| 128 | 4 | length of the cutting commands |
| 132 | 16 | box around the design: smallest x and y, largest x and y, in 1/20 mm |
| 148 | 8 | size of the mat |
| 156 | 4 | 1 |
| 256 | … | the content |

Every byte of the content is combined with A9 hex by exclusive or. It begins with commands of Graphtec's cutter language GP-GL, each ended by the byte 3: settings, then `M y,x` for the start of a line and short binary codes for its steps. After the commands come records with the page, the name of the cutter, the knife settings and a small picture of 40 × 40 dots.

## Open questions and notes

- The group numbers are from the Inkscape wiki, which shows the two bytes of a tag as prefix and suffix. Cutline writes them as one number
- The wiki calls the box corners upper left, upper right, lower right and lower left, and marks its reading of 0415 with a question mark
- According to Cutline, the record 0B05 is followed by a file name without a tag, so a reader can't simply walk to the end of the file
- The steps of the GSP commands are only partly understood

## Sources

- Date: no source
- Signature: [TrID](https://mark0.net/soft-trid-deflist-g.html)
- Machines: [cutter control](https://wiki.inkscape.org/wiki/BlueprintCutterControl) in the Inkscape wiki
- [GSD](https://wiki.inkscape.org/wiki/GSD)
- [file-formats.md](https://github.com/zoro11031/cutline/blob/edcf1c3b349bca678c0ac3d795922fdea8bfa321/docs/file-formats.md)
- [gsd.py](https://github.com/zoro11031/cutline/blob/edcf1c3b349bca678c0ac3d795922fdea8bfa321/cutline/gsd.py)
- [StencilCraft's notes](https://github.com/storytold/stencilcraft/blob/11e40181ab2faeaa18e273d09d1e03c352664a2e/docs/observations/silhouette-studio.md)
