---
id: northcad-3d-drawing
name: "NorthCAD-3D drawing"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["n3d"]
mime_types: []
platforms: ["DOS"]
developers: ["The Quest Company"]
first_released: "<=1991"
date_basis: "copyright years in the manual of version 4.2, from April 1991; between 1987 and 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["northCAD3D"]
opened_by: "nothing found"
status: researched
needs: ["versions"]
---

# NorthCAD-3D drawing

Wire models from NorthCAD-3D, a shareware program for DOS for drawing in three dimensions with straight lines.

## How to recognise it

Begins with `04 00` and `Ver8`. The extension is `.n3d`.

## Versions and variants

The shareware version 4.2 also writes `Ver8`. The version that was sold, 8, has surfaces, objects and groups as well, by the manual of 4.2. No drawing with those was found.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| NorthCAD-3D (DOS, closed) | the original program. By its manual, version 8 also writes DXF, HPGL and PCX; 4.2 doesn't |

## Documentation

- `MANUAL.DOC`, in the package of version 4.2, explains the program and not the file

## Samples

- 10 files on [DiscMaster](https://discmaster.textfiles.com/search?format=northCAD3D), all of them the examples that come with version 4.2

## Original software

- NorthCAD-3D 4.2 (April 1991), shareware, as `ncad3d42.zip` on [Best of PC Windows Shareware 1.0](https://discmaster.textfiles.com/browse/6087)

## Related formats

None recorded yet.

## Technical specification

No description was found. This was worked out from 13 drawings made for the purpose in version 4.2, by changing one thing at a time, and then checked with a second reader on these and on the ten samples. All read to the end, every line names points that exist, and the pictures look right. The program was run but not taken apart.

Whole numbers are 16 bits, signed, low byte first. Fractions are f32. A string is a u16 length and that many bytes.

| Part | Size |
|---|---|
| header | 116 bytes |
| lines | i16 count, then 14 bytes each |
| points | i16 count, then 6 bytes each |
| a third count | i16, 0 in every file; probably the surfaces of version 8 |
| names | 120 strings |

The program writes over an old file without making it shorter, so bytes of the older drawing can follow the last name. Ignore them.

**Line:** i16 first point and second point, counted from 1, i16 colour, 0 to 15, then i16 -1, 1, 0, 0 in every file. No two lines share a point in any file, but a reader should still use the numbers.

**Point:** i16 x, z, -y. The height comes second, and the third number has its sign turned round. All lie between -7000 and 7000. The file doesn't say how large a unit is.

**Names:** `[]` stands for none. In most samples the first one is the name of the drawing. The program of version 8 has room for 100 objects and 20 groups, which would make 120.

### Header

| Offset | Type | Meaning |
|---|---|---|
| 0 | string | `Ver8` |
| 6 | 4 × f32 | the part of the drawing on the screen: left, bottom, right, top |
| 22 | i16 | background colour |
| 24, 26 | i16 | grid of axes: 1 off, 2 on; cursor: 1 small, 2 full screen |
| 32 | i16 | coordinates shown: 1 absolute, 2 relative |
| 36 | 15 × i16 | palette numbers, 0 to 63, for colours 1 to 15. Colour 0 is black |
| 66 | 3 × i16 | cursor, as x, z, -y |
| 78, 80 | i16 | colour for new lines; plane to draw on: 1 left and right, 2 front and back, 3 top and bottom |
| 82, 84 | i16 | how the model is turned and tipped, in degrees |
| 88, 94 | i16 | steps for drawing and for moving |
| 90 | i16 | zoom, from 8 for everything to 1 for the closest |
| 92 | i16 | 1 when there are lines |
| 96 | f32 | scale factor for the next change of size; not a scale of the drawing |

The other bytes of the header are not known.

In EGA mode the palette numbers give the usual 64 EGA colours. In VGA mode the program uses a table of its own.

### The view

There is no perspective, and nothing is hidden. With `r` for the turn and `t` for the tip:

```
across = x cos r + y sin r
depth  = y cos r - x sin r
up     = z cos t + depth sin t
```

This was compared with the program's own picture of one drawing: all of about 800 places along its lines were on a line there.

## Open questions and notes

- How version 8 stores surfaces, objects and groups
- The four fixed numbers after a line's colour are perhaps its surface (-1 for none) and its object

## Sources

- Date and maker: `MANUAL.DOC` of version 4.2, "Copyright (c) 1987-1991 The Quest Company"
- <https://discmaster.textfiles.com/browse/6087>
- Own test drawings from version 4.2, December 2026
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `northCAD3D`
