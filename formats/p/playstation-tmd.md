---
id: playstation-tmd
name: "PlayStation TMD model"
also_known_as: ["TMD", "PsyQ TMD"]
kinds: ["3D model or scene"]
extensions: ["tmd"]
mime_types: []
platforms: ["PlayStation"]
developers: ["Sony"]
first_released: "<=1994"
date_basis: "sourced limit: the first sale of the PlayStation, the machine the models are for"
registry_ids:
  just_solve: "TMD (PlayStation)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# PlayStation TMD model

A TMD file holds one or more three-dimensional objects for the first PlayStation. Each object has a list of corners, a list of normals and a list of drawing packets. The packets look much like the commands that the graphics chip of the machine takes. Programs made with Sony's development kit, PsyQ, use the format, and many games carry it inside their own files.

## How to recognise it

The first four bytes are `41 00 00 00`. The next number is 0 or 1. That is little to go by, so the counts and offsets of the first objects should be checked as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PSXPrev | finds TMD models in game data and shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TMD (PlayStation), at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/TMD_(PlayStation)): a description of the layout, taken from the ReWiki
- [TMDParser.cs](https://github.com/rickomax/psxprev/blob/6de12c342933c24fdf544f49efe1b641d7f8dc2b/Common/Parsers/TMDParser.cs) and [TMDHelper.cs](https://github.com/rickomax/psxprev/blob/6de12c342933c24fdf544f49efe1b641d7f8dc2b/Common/Parsers/TMDHelper.cs) of PSXPrev: the reader of the headers and of the drawing packets
- [Net Yaroze, documentation](https://archive.org/details/NetYarozeDocumentation): user guide and library reference by Sony

## Samples

None recorded yet.

## Original software

- [PlayStation SDK 4.4](https://archive.org/details/playstation-sdk_202301) (Sony, Japan)
- [PSY-Q for the PlayStation](https://archive.org/details/disc-2.7z_202504) (1995)
- [PsyQ SDK 4.6](https://archive.org/details/psyq-sdk) (Sony). Changed copy: "altered and messy", by its description; no unchanged copy of this version was found

## Related formats

- [Resident Evil EMD model](../r/resident-evil-emd.md) keeps its meshes in a form of this format.
- [TIM (PlayStation graphics)](../t/tim-playstation-graphics.md) is the usual picture format for the textures.

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | identifier, 0x41 |
| 4 | 4 | flags. With bit 0 clear, the offsets in the object table count from the start of that table, byte 12. With the bit set they are addresses in memory |
| 8 | 4 | number of objects |
| 12 | 28 × objects | object table |

An object:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | offset of the corners |
| 4 | 4 | number of corners |
| 8 | 4 | offset of the normals |
| 12 | 4 | number of normals |
| 16 | 4 | offset of the packets |
| 20 | 4 | number of packets |
| 24 | 4 | scale, signed. The size of the model is to be multiplied by 2 to the power of this number |

A corner and a normal take 8 bytes each: X, Y and Z as signed 16-bit numbers and two bytes that are not used. In a normal, 4096 stands for 1.

**Packets.** Each packet begins with four bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | length of the finished drawing command in memory, in words of 4 bytes |
| 1 | 1 | length of the data that follows here, in words of 4 bytes. A reader can skip a packet with it |
| 2 | 1 | flag |
| 3 | 1 | mode |

| Bit | Flag | Mode |
|---|---|---|
| 0 | set: no lighting | set: the brightness of the texture is not changed |
| 1 | set: seen from both sides | set: half transparent |
| 2 | set: a colour for each corner | set: with texture |
| 3 | - | set: four corners, clear: three |
| 4 | - | set: a normal for each corner (Gouraud), clear: one normal |
| 5–7 | - | 1 polygon, 2 line, 3 sprite |

The data of a polygon come in this order:

1. With a texture: U and V, one byte each, for every corner. After the first pair comes the number of the colour table, after the second the number of the texture page (16 bits each). After the third and fourth come two unused bytes.
2. Without a texture, or without lighting: one colour, or one for each corner. A colour is red, green, blue and one byte more.
3. The numbers of normals and corners, 16 bits each, counted from 0. With one normal, this comes first and the corners follow. With a normal for each corner they alternate: normal, corner, normal, corner. Without lighting there are only corners.
4. Two bytes to fill the last word, where they are needed.

## Open questions and notes

- The Just Solve text and PSXPrev differ in the textured triangle (mode 0x34). The text puts each corner before its normal, PSXPrev the normal before the corner. The two readers of the related Resident Evil format also put the normal first.
- The Just Solve text calls the flags and the scale unknown. What is said here about them comes from PSXPrev.
- PSXPrev marks its reading of lines and sprites as untested.
- The document of Sony that defines the format was not found in a place that offers it openly.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_(console)>
- [TMD (PlayStation), at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/TMD_(PlayStation))
- [TMDParser.cs](https://github.com/rickomax/psxprev/blob/6de12c342933c24fdf544f49efe1b641d7f8dc2b/Common/Parsers/TMDParser.cs)
- [TMDHelper.cs](https://github.com/rickomax/psxprev/blob/6de12c342933c24fdf544f49efe1b641d7f8dc2b/Common/Parsers/TMDHelper.cs)
