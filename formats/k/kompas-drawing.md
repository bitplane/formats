---
id: kompas-drawing
name: "KOMPAS drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["cdw", "frw"]
mime_types: []
platforms: ["Windows"]
developers: ["ASCON"]
first_released: "~1996"
date_basis: "sourced limit: the date of the oldest file seen"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kompasDrawing"]
opened_by: "closed program only"
status: researched
needs: ["versions"]
---

# KOMPAS drawing

Drawings from KOMPAS, a Russian computer-aided design program by ASCON. `.cdw` is a drawing on a sheet and `.frw` a fragment without a sheet. The matching 3D files are `.m3d` for parts and `.a3d` for assemblies.

## How to recognise it

- Newer files are ZIP archives (`PK 03 04`) whose first file is called `FileInfo`.
- Older files begin with `KF` (`4B 46`), and at 6 is the u16 4096.

The start of a file doesn't say what is in it. The directory inside does, by a u16: 1 a sheet, 2 a fragment, 4 a part.

Names other tools give it: `KOMPAS Drawing`, `KOMPAS Drawing (Unicode)`, `KOMPAS-3D Fragment`.

## Versions and variants

| Files | Outer file | Text | Seen in |
|---|---|---|---|
| version 8, 2006 | `KF`, blocks and a table, nothing packed | Windows-1251 | 73 known files of version 8.0 |
| stamp 15.0 | `KF`, the same with larger numbers, nothing packed | UTF-16 | 3 files of 2020 |
| version 24 | ZIP. In it `Contents`, which begins with `KF` and is packed | UTF-16 | 3 files |

Other versions weren't seen. [TrID](https://mark0.net/soft-trid-deflist.html) also knows `KF` files with and without Unicode, and puts the ZIP at version 15.

**The version is a u32**, called the stamp here: `33 01 00 08` is 0x08000133, version 8.0 and a number 0x133. In files of version 24 the text in `FileInfo` gives the name `KOMPAS_24.0` and the number 0x18000002 side by side. For the older ones, reading 8.0 and 15.0 out of the number is a guess by that pattern. The program that wrote the first ones is version 8.

## What opens it

| Program | What it does |
|---|---|
| [KOMPAS-3D viewer](https://github.com/turovnikoff/kompas-3d-viewer) (source readable, all rights reserved) | reads lines, circles, arcs, text and sizes from newer drawings, and exports DXF. The author lists what it misses: sheet frame, hatching, line styles, layers, colours |
| [KompasFileReader](https://github.com/kozintsev/KompasFileReader) (Apache-2.0) | reads the data fields, not the drawing; for versions 16 and 17 |

This comes from the tools' own source, documentation or format list. The tools weren't run.

## Documentation

- [FORMAT.md](https://github.com/turovnikoff/kompas-3d-viewer/blob/ba6cbc74ebbf50db6c469baeac4154b95d56d47c/FORMAT.md) of the KOMPAS-3D viewer, in Russian: what its author worked out from files of versions 20, 21 and 24. Section 9 is about drawings. The rest of this page comes from files

## Samples

- Of version 24, in the viewer's folder [examples](https://github.com/turovnikoff/kompas-3d-viewer/tree/ba6cbc74ebbf50db6c469baeac4154b95d56d47c/examples): [`Bolted plate drawing.cdw`](https://github.com/turovnikoff/kompas-3d-viewer/blob/ba6cbc74ebbf50db6c469baeac4154b95d56d47c/examples/bolted_plate/Bolted%20plate%20drawing.cdw) (96,763 bytes), [`Bolted plate fragment.frw`](https://github.com/turovnikoff/kompas-3d-viewer/blob/ba6cbc74ebbf50db6c469baeac4154b95d56d47c/examples/bolted_plate/Bolted%20plate%20fragment.frw) (49,612 bytes), [`Bolted plate.spw`](https://github.com/turovnikoff/kompas-3d-viewer/blob/ba6cbc74ebbf50db6c469baeac4154b95d56d47c/examples/bolted_plate/Bolted%20plate.spw) (229,914 bytes)

## Original software

- KOMPAS-3D LT V8 Plus (2006, in Russian, free for learning), on a magazine disc on [DiscMaster](https://discmaster.textfiles.com/browse/45568). It reads DXF
- [KOMPAS-3D Study, versions 20 to 22](https://archive.org/details/kompas-3-d-study-v20-and-v21), for Windows, free for learning, by the item's title

## Related formats

- [ZIP](https://fileformats.archiveteam.org/wiki/ZIP): the outer file
- DXF: what the viewer exports
- [KOMPAS-3D model](../k/kompas-3d-model.md): 3D parts and assemblies from the same program

## Technical specification

Low byte first. Angles in shapes are in radians. Lengths are in millimetres, x to the right and y up. Unless it says otherwise, this is version 8.

### The outer file

It is a small file system: blocks of at most 4096 bytes, one after another, then a table with the place and size of each, then the numbers of the blocks that hold the directory. The directory gives names to streams and lists the blocks of each.

| Part | Version 8 | Stamp 15.0 | Version 24, in `Contents` |
|---|---|---|---|
| head | `KF`, u32 stamp, u16 4096, u32 place of the table, u32 number of blocks N, u32 number of directory blocks A, u32 0 | `KF`, u32 stamp, u16 4096, u32 place of the table, u64 N, u64 A, 8 zeros | `KF` |
| blocks | from 24 | from 36 | zlib streams one after another, with no lengths |
| table | N × (u32 place, u16 size) | N × (u64 place, u16 size) | none |
| then | A × u32 | A × u64, `FF FF` | the directory itself, not packed |

In version 24 the end of a zlib stream has to be found by unpacking it. The first is number 0. A stream whose packed form is longer than 4096 bytes has several numbers in the directory, one for each 4096 bytes begun, and the next stream goes on counting from there.

**The directory** in version 8: `80 43 30`, u32 stamp, 3 zeros, u16 kind (1, 2 or 4), u8 1, u32 number of children. Then the entries:

| Bytes | Content |
|---|---|
| 1 | 2 |
| 3 | `00 1F 4F` a stream, `80 7F 57` a folder |
| 4 | the stamp |
| 1, 2, 1 | 1, u16 number of the folder it is in (0 is the root, the others count in the order they come), 0 |
| 1 | how it is named: 0 a u16 number follows, 1 a text (u16 length, letters) |
| stream | u32 count, that many u32 numbers of blocks, u16 0 |
| folder | u8 1, u32 number of children, which follow |

A u32 ends it. In the later files counts and block numbers are u64. The stamp is replaced by a u64 2, the stamp and a second one, and the head has it twice. A folder has a stamp more behind its class, in version 24 with `01` and a u16 before that. A text has the mark 2, and a u32 number of UTF-16 letters. With these rules every directory of the 79 files comes out to the last byte, and every block is used once.

### Objects

Inside a stream objects are written one in the other:

- a pointer is 0 for none, 1 and a u16 for an object that came before, or 2 and then the object itself
- an object is 3 bytes of class and its fields. If the first is `80`, it gets the next number, by which a pointer can name it. If it is `00`, it can't be named
- a list is `01`, u32 count, and that many pointers

Classes are written here by their second and third byte. A class has no length, so one that isn't known can't be skipped. The numbers go on from the system view to the first view of a sheet and on to the next.

### Streams of a drawing

| Stream | Content |
|---|---|
| `/2` | a small TIFF picture |
| `/_KD_I/_DI_D` | made and changed, each a u16 date and a u16 time as DOS has them. The lowest five bits of the time count whole seconds, so from 32 on a bit is missing |
| `/115/100/65535` | the drawing of a fragment |
| `/115/203/100/65535` | what lies on the sheet itself |
| `/115/203/100/N` | view N of a sheet |
| `/115/220`, `/115/221` | the numbered notes above the title block, and the surface mark for all other faces |
| `/202/65535` | the title block |
| `/230`, `/240` | the path of the part that the views show |

The paths of drawings and views under `/115` are the same in the later files.

### Views

A fragment is class `5471`, the sheet itself `453A`, a view `2E5B`. Each has a u8 state (8 the current one), axes of its own (place, two directions, name), its layers, f64 scale, six f64, f64 x and y on the sheet, cosine, sine, minus sine, cosine of its turn, two boxes, and four lists: shapes, helper lines, marks and texts, groups. Then a sheet or view has 4 zeros, its name and a note, and a view its u32 number and a pointer to `1E27`, if it shows a part. Shapes are in real size, and the view places them.

A layer is `0D60`: u32 number, u8 state added up (0 normal, 2 hidden, 4 locked, 8 current), RGB and a zero, name, note.

### Shapes

They begin with a u32 layer and a u16 style. Then the curve follows as an object of its own.

| Class | Shape | Curve, all f64 |
|---|---|---|
| `0017` | line | `520B`: x1, y1, x2, y2 |
| `015C` | circle | `180D`: x, y, radius |
| `1F23` | arc | `6A10`: x, y, radius, start, sweep. Below 0 the sweep is clockwise |
| `1F3D` | ellipse | `7814`: x, y, direction of both axes, both half axes |
| `205A` | part of an ellipse | `0F36`: a pointer to `7814`, two angles, i16 direction |
| `6836` | line without ends | `696E`: point, direction |
| `723F` | polyline | `7978`: u16 number of points less 1, the points, length, box, u8 closed |
| `7E69` | curve | `181C`: Bézier, for each point handle, point, handle. `0575`: NURBS, with u16 order, weights and knots |
| `0731`, `7853`, `3253` | outline, rectangle, polygon | `740C`: a list of the pieces |
| `6E4C` | point | x, y, a direction, u16 kind. No curve of its own |
| `1E7C` | lines at a distance | two f32 distances, a pointer to the first curve, and the finished ones |
| `1E66` | hatching | see below |
| `6452` | group ("macro") | four lists, as in a view |

**In files with stamp 15.0 and of version 24** the shapes have the same classes, but the curves differ: `4708` is x1, y1, x2, y2, and `6A10` stands for circles, arcs and ellipses alike: centre, the direction of both axes, two radii, start and end angle. Version 8 has a radius and a sweep in the same place.

**Styles** are numbers: 0 main, 1 thin, 2 centre line, 3 dashed, 4 thick, 5 dash and two dots, 6 thick centre line, 7 thick dashed, 8 helper line, 9 the wavy line of a break, 10 ISO dashed, 50 not drawn. Their widths and colours aren't in the file. By the program's help 11 to 20 are ISO 03 to 12.

**Hatching** has a pointer to `7D68` (u16 pattern, f32 distance, f32 angle in degrees, f64 x and y where it starts) or to `1278` (RGB of a filling), then a list of the edges. Later outlines are holes. The lines of the pattern aren't stored.

**Text** is `7E70`, with a place, two directions and a line of parts `5078`. In each part a letter 1 stands where a mark is worked in, such as a raised number or a sign from the program's symbol font: 1 degree, 2 diameter, 26 concentric, 77 R. The name of the font is stored, and never the shape of a letter.

### Dimensions and marks

`0E24` is a straight dimension, `0A23` an angle, `4809` a diameter, `2C76` a radius, `5812` a height. Each has a place and directions of its own, and all that follows counts from there: a box, f64 value, the finished lines and arcs (`071C`, `1828`, `0657`, each with a u16 for both ends: 50 nothing, 51 an arrow), and the text in pieces: sign, value, tolerance, unit and what comes after. The tolerance class, such as `H7`, is there also when it isn't shown. Nothing points at the shape that was measured.

Other marks: `7211` centre line, `4668` centre mark, `7F33` cutting line, `4C1E` view arrow, `056C` surface mark, `0D17` note with an arrow, `2D16` position number, `7A60` datum letter, `076C` tolerance frame with its cells. All have their lines finished except the cutting line, which is only its points and the letter.

### Views made from a part

`1E27` belongs to a view that the program made from a [part](../k/kompas-3d-model.md):

- u32 count, then for each line: u32 number of the part, u32 number of the step that made this edge, u32 code, the finished line, arc, circle or corner, and a u8: 1 hidden, 2 where faces meet smoothly, 3 both
- the finished cut faces, as hatchings
- how it was made: `082F` a standard view with the path of the part and a matrix, `1924` a view beside another, `267E` a section, with pointers to the view and to its cutting line. Before this pointer are 7 bytes, and the fifth is 9 if hidden lines are drawn and 8 if not

So the sheet can be drawn without the part. Hidden lines have a dashed style and corners style 50. **A view keeps its hidden lines also when they aren't shown**, as in the section of the test drawing, and a reader has to look at that byte. The step numbers agree with the part. The codes don't occur in the part's file, and how they are made isn't known.

After a change of the part the program puts a cross over the old views until they are made again. Dimensions stay as they were.

### Sheet and title block

`/202/65535` has 8 bytes, u32 size (4 for A4), u32 a multiple, u16 1 for a lying sheet, 2 bytes, f32 width and height, upright, the path of the program's library of frames twice, f64 number of the frame (1 the usual one, 14 only a border, 0 none), and the cells, each a number with lines of text: 1 name, 2 number, 3 material, 5 mass, 0x8006 scale, 0xC020 size of the sheet.

**The frame isn't in the file**, and neither are the places of the cells. Both are in the library that comes with the program. The small picture is the only place where they can be seen.

A sheet holds the full path of the program's library, of the part, and of the drawing itself if someone edited the title block.

## Open questions and notes

- Files between versions 8 and 24, except for the three with stamp 15.0
- How the codes of edges in a view are made
- Text styles in `/106`, and most of `/201`
- The licence of the KOMPAS-3D viewer forbids using it without permission

## Sources

- Date: files that came with version 8 say they were made in September 1996
- Experiments with KOMPAS-3D LT V8 Plus: 73 files with known contents
- <https://github.com/turovnikoff/kompas-3d-viewer>
- <https://github.com/kozintsev/KompasFileReader>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (KOMPAS Drawing)
