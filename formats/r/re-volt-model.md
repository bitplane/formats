---
id: re-volt-model
name: "Re-Volt model (PRM) and world (W)"
also_known_as: ["PRM", "W", "Re-Volt mesh"]
kinds: ["3D model or scene"]
extensions: ["prm", "w"]
mime_types: []
platforms: ["Windows", "Dreamcast", "PlayStation", "Nintendo 64"]
developers: ["Acclaim Studios London"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Re-Volt model (PRM) and world (W)

Models of the racing game Re-Volt, in which small radio-controlled cars drive through houses and gardens. A `.prm` file holds one object, such as the body of a car. A `.w` file holds the scenery of a track.

## How to recognise it

There is no mark. In a `.prm` file the two first 16-bit numbers give the size: 4 + 60 x faces + 24 x points.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Re-Volt add-on | import and export for Blender |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Re-Volt add-on: the structures](https://github.com/Yethiel/re-volt-addon/blob/375197638ff1871c4d8bbdc8fe78dea41cb50b5e/io_revolt/rvstruct.py)
- [Re-Volt add-on: constants and axes](https://github.com/Yethiel/re-volt-addon/blob/375197638ff1871c4d8bbdc8fe78dea41cb50b5e/io_revolt/common.py)
- [Re-Volt add-on: import of models](https://github.com/Yethiel/re-volt-addon/blob/375197638ff1871c4d8bbdc8fe78dea41cb50b5e/io_revolt/prm_in.py)

## Samples

None recorded yet.

## Original software

- [Re-Volt Demo](https://archive.org/details/Re-Volt) (Windows, 1999)
- [Several demos](https://archive.org/details/re-volt-pc-demos-1999) (Windows, 1999)
- [CD of the game](https://archive.org/details/cdrom_ReVolt_CD1)
- [Re-Volt](https://store.steampowered.com/app/287310/) at Steam (new edition, 2022)

## Related formats

None known.

## Technical specification

Numbers are little-endian.

**PRM:** number of faces, number of points (16 bits each), the faces, the points.

A **face**, 60 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | bits for its kind |
| 2 | 2 | number of the texture, -1 for none |
| 4 | 8 | four points, 16 bits each, counted from 0 |
| 12 | 16 | four colours: blue, green, red and transparency, one byte each; 0 is not transparent |
| 28 | 32 | four texture positions: u and v as floats |

| Bit | Meaning |
|---|---|
| 1 | four corners; without it three, and the fourth place isn't used |
| 2 | seen from both sides |
| 4 | can be seen through |
| 0x80 | mirror |
| 0x100 | another way of mixing |
| 0x200 | animated texture |
| 0x400, 0x800 | no reflections; reflections |
| 0x1000 | cloth |
| 0x2000 | not drawn |

A **point** has 24 bytes: place and normal, 3 floats each.

**World:**

1. number of meshes, 32 bits, then the meshes. Each has a ball around it (centre and radius), a box (least and greatest x, then y, then z), and then the same data as a PRM file.
2. number of large cubes, 32 bits. Each has a centre, a size, a count and the numbers of the meshes inside it.
3. number of texture animations, 32 bits. Each has a count of frames; a frame is a texture (32 bits), a time (float) and four texture positions.
4. a colour of 4 bytes for each face with bit 0x800

y points down. The add-on divides lengths by 100 for Blender.

## Open questions and notes

Everything here comes from one tool. No independent reader was searched for.

## Sources

- Date: <https://en.wikipedia.org/wiki/Re-Volt>
- [Re-Volt add-on: the structures](https://github.com/Yethiel/re-volt-addon/blob/375197638ff1871c4d8bbdc8fe78dea41cb50b5e/io_revolt/rvstruct.py)
- [Re-Volt add-on: constants and axes](https://github.com/Yethiel/re-volt-addon/blob/375197638ff1871c4d8bbdc8fe78dea41cb50b5e/io_revolt/common.py)
- [Re-Volt add-on: import of models](https://github.com/Yethiel/re-volt-addon/blob/375197638ff1871c4d8bbdc8fe78dea41cb50b5e/io_revolt/prm_in.py)
