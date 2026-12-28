---
id: modelshop-model
name: "ModelShop model"
also_known_as: []
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Paracomp", "Macromedia", "Electric Café"]
first_released: "<=1989"
date_basis: "sourced limit: an advertisement in Macworld, September 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# ModelShop model

Models from ModelShop, a Macintosh program for drawing interiors, buildings and cities in 3D and for flying through them.

## How to recognise it

- Begins with the bytes 1, 1 and then `SMRFOBJT`.
- Macintosh type `MODL`, creator `MDSP`.

## Versions and variants

The first ModelShop came from Paracomp in San Francisco, by 1989. Only files that come with version 2.5 were seen. ModelShop II, the version sold by Macromedia, wasn't checked.

## What opens it

| Program | What it does |
|---|---|
| ModelShop 2.5 (Macintosh) | makes and opens them |

No open reader was found.

## Documentation

- None for the format. The tutorial in the demo kit describes how one of the samples is made, step by step

## Samples

- 4 models in the demo kit of version 2.5, in [an AOL file library](https://discmaster.textfiles.com/browse/12775)
- Models of 1991 with the demo of ModelShop II on the [Apple demo CD of 1992](https://archive.org/details/apple-macintosh-demo-applications-cd-1.0-1992), such as `Final Demo File` and `San Francisco II`. They have the type `MODL` and the creator `MDSP`

## Original software

- The demo of version 2.5 is in the same kit.
- The [Apple demo CD of 1992](https://archive.org/details/apple-macintosh-demo-applications-cd-1.0-1992) has a demo of ModelShop II 1.2, of December 1991. It was not opened for this page

## Related formats

None recorded yet.

## Technical specification

Worked out from the 4 models. All of them are read to the last byte, with all 282 shapes, and were drawn and look right. The tutorial's own model has the sizes and the material that its text asks for.

High byte first; real numbers are f32. Names are 32 bytes, a length and then the text. What follows the text is left over.

### Chunks

After the first 6 bytes the file is a row of chunks. A chunk has four letters, u32 length with the 8 bytes of its head, and u16 type.

- `LIST` has u32 count at byte 12, and that many chunks from byte 16.
- `OBJT` has its name at 20, its number at 56 (u32) and its type again at 60. Shapes, layers and symbols end with a `LIST` of what they contain, which may be empty.

| Type | Contents |
|---|---|
| 16 | the model, always first |
| 4 | drawing planes: `Plan`, `NS Elevation`, `EW Elevation` |
| 128 | views |
| 8 | windows |
| 32 | materials |
| 64 | lights |
| 256 | styles |
| 512 | symbols |
| 2 | layers |
| 1 | shapes, inside layers, symbols and other shapes |
| 1024, 8192 | always empty |

The model has a place on the earth: latitude as f32 at byte 0x42A of the file, longitude at 0x42E, time zone in seconds at 0x436 and the name of the city at 0x43A. In all samples it is San Francisco, 37.8 and 122.4, with -28,800.

### Shapes

| Offset | Contents |
|---|---|
| 100 | u16 kind |
| 112 | u32 bytes of the shape's own data, from 152; for a light 2, probably its place in the list of lights |
| 120 | u32 material, counted from 1 in the list of materials |
| 136 | symbol of a placed symbol, probably counted from 1; -1 in other shapes |
| 152 | x, y, z |
| 164 | turn about x, y and z in degrees, clockwise |
| 176 | scale along x, y and z |
| 188 | u16: 1 solid, 2 to 4 walls |
| 192 | thickness of the walls |
| 196 | height, which can be negative |

To place a point of a shape, turn it about x, then y, then z, then scale it, then add x, y, z. This fits the finished corners of all 152 rectangles, ovals and arcs, 38 of them mirrored with a scale of -1. The height goes along the shape's own z, before the turn.

| Kind | Shape | From 200 |
|---|---|---|
| 1 | line | as a polygon, with 2 points |
| 2 | polygon | u16 1 if closed, u16 0, u32 count, then the points |
| 3 | Bézier outline | the same, with three points for each corner: control point, corner, control point |
| 4 | arc | as an oval, then two angles |
| 5 | rectangle | 4 finished corners, then width and height at 264 |
| 6 | oval | as a rectangle, then u16 number of sides at 272 |
| 13 | subtraction | no data; the shapes inside are the solid and what is cut from it |
| 15 | group | no data |
| 16 | placed symbol | no more data |
| 17 | mesh | u32 points, u32 faces, 32 bytes, then points and faces |
| 20 | place of a light | no data |

A point has 16 bytes: x, y, z, and its last place on the screen as two i16. Polygons and outlines have 16 more bytes after their points. A face is a u32 count, the numbers of its points from 0, and a u32 0.

A placed symbol contains a finished copy of the symbol's shapes, already in their places, so a reader can skip the symbols. In a symbol the finished corners of rectangles and ovals are left over, and only the place, turn and size count. The place of the shapes in a group is their final one.

A material has a colour as three u16, red, green and blue, at 104, how it takes the light in f32 from 112, and a second colour at 128.

A view has the point it looks at in f32 at 120, the angle of view at 160, two angles for the direction at 164, a distance at 172 and a date at 176 (year, month, day, hour, minute as u16).

## Open questions and notes

- What the date of a view is for. It is some weeks older than the files, so it isn't the day of the last change. It may be for the sun.
- The difference between the walls 2, 3 and 4. They may be inside, middle and outside.
- By the tutorial there are also intersections and lathes. They weren't in the samples.
- The kinds of the lights, and the styles.

## Sources

- [DiscMaster](https://discmaster.textfiles.com/browse/12775)
- ModelShop 2.5 Tutorial, Electric Café, 1996
- [Macworld, September 1989: advertisement of Paracomp](https://archive.org/details/MacWorld_8909_September_1989)
- [Apple demo CD of 1992: list of files](https://archive.org/details/apple-macintosh-demo-applications-cd-1.0-1992)
