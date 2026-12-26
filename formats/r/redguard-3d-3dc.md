---
id: redguard-3d-3dc
name: "Redguard model (3D, 3DC)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3d", "3dc"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Redguard model (3D, 3DC)

Models of the DOS game The Elder Scrolls Adventures: Redguard. `3D` files stand still; `3DC` files hold several frames of a movement.

## How to recognise it

The file begins with its version as text: `v2.6`, `v2.7`, `v4.0` or `v5.0`.

## Versions and variants

The models of the racing game XCar are of version 2.6: they start with the text `v2.6`, says [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/0/3d-xcar.trid.xml), which was made from 65 files. Versions 2.6 and 2.7 use some fields of the header differently, have shorter faces, and store the place of a point in bytes and not its number. A fan project states that version 5.0 adds larger entries to the fourth section, which holds boxes around parts of the model.

## What opens it

| Program | What it does |
|---|---|
| 3DFileTest | program by Dave Humphrey for the UESP wiki: reads the files and writes FBX |
| redguard-unity | rebuild of the game in Unity; reads the models with their frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- 3DFileTest: [`Redguard3dFile.h`](https://github.com/uesp/redguard-3dfiletest/blob/749fc42e6f3c67606680dd0ab12c121e68bea1bf/3DFileTest/Common/Redguard3dFile.h), [`Redguard3dFile.cpp`](https://github.com/uesp/redguard-3dfiletest/blob/749fc42e6f3c67606680dd0ab12c121e68bea1bf/3DFileTest/Common/Redguard3dFile.cpp)
- redguard-unity: [`RG3DFile.cs`](https://github.com/RGUnity/redguard-unity/blob/41f09dea85183cdca93ecddd78e94b0628b9126e/io_tst/3dctst/RG3DFile.cs)
- [3D Model File Format](https://michidk.github.io/redguard-preservation/formats/models/3d.html) of the Redguard Preservation project, written with the help of AI

## Samples

None recorded yet.

## Original software

- [XCar: Experimental Racing](https://archive.org/details/XCAR_Bethesda_1997) (1997) for DOS, an image of the disc. It was not opened for this page

## Related formats

- [Redguard palette (COL)](../r/redguard-col.md) and [Redguard font (FNT)](../r/redguard-font.md) are other files of the game

## Technical specification

Numbers have the low byte first. The header has 64 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version, text |
| 4 | 4 | number of points |
| 8 | 4 | number of faces |
| 12 | 4 | radius around the model |
| 16 | 4 | number of frames |
| 20 | 4 | offset of the list of frames |
| 24 | 4 | number of corners of all faces |
| 28 | 4, 4 | offset and count of the fourth section |
|  | 4 | zero |
|  | 4 | offset of the list that gives each corner its normal |
|  | 4 | offset of the normals of the corners |
|  | 4 | offset of the points |
|  | 4 | offset of the normals of the faces |
|  | 4 | number of corners once more |
|  | 4 | offset of the faces |

In versions 2.6 and 2.7 the field at byte 24 holds the offset of the normals of the corners, and the field at byte 44 something else.

**Points:** three whole numbers of 4 bytes. 256 units make one.

**Face,** versions 4.0 and 5.0:

| Size | Meaning |
|---|---|
| 1 | number of corners |
| 1 | not known |
| 4 | texture |
| 4 | zero |
| 8 for each corner | number of the point (4 bytes), texture coordinates U and V (2 bytes each, with sign) |

In versions 2.6 and 2.7 the field for the texture has 2 bytes, and the number of the point is multiplied by 12.

U and V are differences: each corner adds its values to those of the corner before it. The sum counts sixteenths of a pixel.

**Texture,** in versions 2.6 and 2.7: the upper 9 bits are the number of the texture file, the lower 7 bits the picture in it. Very small file numbers mark a face with one plain colour, and the number of the colour stands in the low byte. In versions 4.0 and 5.0 a face has a plain colour if the upper 12 bits are 0xFFF; the colour is then the second-lowest byte. Otherwise, with t = (value / 256) - 4000000 and all divisions without a rest:

1. a = (t / 250) mod 40
2. b = ((t - 250 a) / 1000) mod 100
3. c = (t - 250 a - 1000 b) / 4000
4. number of the texture file = a + b + c
5. with the lowest byte p, number of the picture = (p mod 10) + 10 (p / 40)

**Normals of the faces:** three whole numbers each, divided by 256. **Normals of the corners:** three floating-point numbers. The list for the corners holds offsets in the file, one for each corner of each face.

**Frames:** 16 bytes each: offset of the points, offset of the normals of the faces, two numbers. In redguard-unity all frames after the first have points of 16-bit numbers, unless the fourth number of the first frame is 4.

## Open questions and notes

- The readers don't agree which small texture numbers of versions 2.6 and 2.7 mean a plain colour: redguard-unity takes 0 and 1, the text of the Preservation project has another limit.
- 3DFileTest couldn't find the points of all old `3DC` files: some start right after the faces, others later.
- The page on the UESP wiki wasn't opened; the site refuses automatic readers.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_Adventures:_Redguard>
- [`Redguard3dFile.h`](https://github.com/uesp/redguard-3dfiletest/blob/749fc42e6f3c67606680dd0ab12c121e68bea1bf/3DFileTest/Common/Redguard3dFile.h)
- [`Redguard3dFile.cpp`](https://github.com/uesp/redguard-3dfiletest/blob/749fc42e6f3c67606680dd0ab12c121e68bea1bf/3DFileTest/Common/Redguard3dFile.cpp)
- [`RG3DFile.cs`](https://github.com/RGUnity/redguard-unity/blob/41f09dea85183cdca93ecddd78e94b0628b9126e/io_tst/3dctst/RG3DFile.cs)
- [3D Model File Format](https://michidk.github.io/redguard-preservation/formats/models/3d.html)
- [TrID's definition of the models of XCar](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/0/3d-xcar.trid.xml)
