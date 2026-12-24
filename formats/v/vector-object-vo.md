---
id: vector-object-vo
name: "Vector Object (VO)"
also_known_as: ["Vector Object Utils"]
kinds: ["3D model or scene"]
extensions: ["vo"]
mime_types: []
platforms: ["DOS"]
developers: ["Alex Chalfin"]
first_released: "1995"
date_basis: "sourced: the files in the archive of version 0.90 are dated August 1995"
registry_ids:
  just_solve: "VO (Vector Object Utils)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Vector Object (VO)

A small binary format for 3D shapes from the time of DOS demos. Alex Chalfin ("Phred") made it with a set of helper programs that turn DXF and ASC files into it.

## How to recognise it

There is no signature. The first two bytes are flags, and in a usable file the lowest two bits are set. Then come the number of points and the points.

Other formats use the ending `.vo` too, among them parts of [Vivid scenes](../v/vivid-scene.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Vector Object Utils | the author's DOS programs: two converters to VO, tools to split, turn and light the faces, and a viewer |

No program that turns VO files into something else was found. A search on GitHub for the name of the package had no result.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vector Object Utils 0.90 (ZIP)](https://www.sac.sk/download/graph/vo_090.zip): the description is the file `VOFORMAT.TXT`
- [Just Solve the File Format Problem: VO (Vector Object Utils)](http://fileformats.archiveteam.org/wiki/VO_(Vector_Object_Utils))

## Samples

None recorded yet.

## Original software

- [Vector Object Utils 0.90 (ZIP)](https://www.sac.sk/download/graph/vo_090.zip), from a collection of free DOS programs

## Related formats

- [Vivid scene](../v/vivid-scene.md): another use of the ending `.vo`

## Technical specification

Whole numbers are signed or unsigned 16-bit. The description doesn't name the byte order; the programs run on DOS, so little-endian is likely.

The file starts with 16 bits of flags. They tell which parts follow:

| Bit | Part |
|---|---|
| 0 | points |
| 1 | faces |
| 2 | normal of each face |
| 3 | normal of each point |
| 4 | way of shading for each face |
| 5 | colour of each face |
| 6 | palette |
| 7 | texture places |
| 8 | texture picture |
| 9–15 | free for own use |

The parts have no length field. A reader has to work out where each one ends.

| Part | Contents |
|---|---|
| Points | 16-bit count, then x, y and z of each point as signed 16-bit numbers |
| Faces | 16-bit count, one byte with the highest number of corners (mostly 3), then for each face that many 16-bit numbers of points. A face with fewer corners repeats its last one. |
| Normals of faces, of points | x, y and z as signed 16-bit numbers, where 256 stands for 1. There are as many as faces or points. |
| Shading, colour | one byte per face |
| Palette | one byte with the number of colours, then red, green and blue from 0 to 255 |
| Texture places | for each corner of each face two bytes, x and y in the texture |
| Texture picture | one byte for its kind, a 32-bit length, then the picture file |

The kind of the picture is one bit: 1 BMP, 2 PCX, 4 LBM, 8 GIF, 16 JPEG, 32 VOT, 64 a secret format of the maker of the file.

**VOT** is a raw picture: one byte for the width, one for the height, 768 bytes of palette, then one byte per pixel, row by row.

## Open questions and notes

- It isn't said whether the numbers of points start at 0 or 1, nor what the shading values mean.
- The text names the order points, faces, normals, colours, texture places, texture picture. Shading and palette are missing in that list; the order of the bits is used above.
- A palette with 256 colours doesn't fit its count of one byte. The text doesn't say what happens then.
- This layout comes only from the author's text. No file was opened.

## Sources

- [Vector Object Utils 0.90 (ZIP)](https://www.sac.sk/download/graph/vo_090.zip)
- [Just Solve the File Format Problem: VO (Vector Object Utils)](http://fileformats.archiveteam.org/wiki/VO_(Vector_Object_Utils))
