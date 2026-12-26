---
id: freespace-pof
name: "FreeSpace model (POF)"
also_known_as: ["PSPO"]
kinds: ["3D model or scene"]
extensions: ["pof"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Volition"]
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
needs: ["date", "samples", "versions"]
---

# FreeSpace model (POF)

The ships, stations and weapons of the space games Descent: FreeSpace and FreeSpace 2. A file holds the parts of a ship in several levels of detail, and everything the game must know about it: the places of guns, engines and docking ports, the paths of flight and the shield.

## How to recognise it

The file begins with `PSPO`, followed by the version as a 32-bit number, low byte first. The number is the main version times 100 plus the second part: 2117 is version 21.17.

## Versions and variants

| Version | What is new |
|---|---|
| 19.03 | weight, centre of weight and how hard the ship is to turn |
| 20.02 | paths name the part they belong to |
| 20.07 | lights inside the model |
| 20.14 | the first game, Descent: FreeSpace; cuts through the hull |
| 21.16 | `HDR2` and `OBJ2` in place of `OHDR` and `SOBJ` |
| 21.17 | FreeSpace 2; engines have a text of properties |
| 21.18 | weapons mounted at an angle |
| 22.00 | everything starts at a multiple of four bytes; new tree for the shield |
| 22.01 | as 22.00, with the angles of 21.18 |
| 23.00 | parts with more points |
| 23.01 | parts that slide |

Version 21.18 and the later ones come from the players who carry the game on. Version 22.00 has no angles, although 21.18 has.

## What opens it

| Program | What it does |
|---|---|
| [FreeSpace Open](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/model/modelread.cpp) (C++) | the game itself, carried on from the published source code |
| [Pof Tools](https://github.com/Baezon/pof-tools/blob/902fa837908b8c6db49a7c604e6e37cfe341cade/README.md) (Rust) | opens and changes models, converts them to and from DAE |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [modelread.cpp](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/model/modelread.cpp) and [modelsinc.h](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/model/modelsinc.h): reader of the game, with a list of versions
- [parse.rs](https://github.com/Baezon/pof-tools/blob/902fa837908b8c6db49a7c604e6e37cfe341cade/pof/src/parse.rs): reader of Pof Tools

## Samples

None recorded yet.

## Original software

FreeSpace by Volition. Its source code was published and lives on as FreeSpace Open. An older editor of the models is PCS2.

## Related formats

- [Descent 3 polygon model (OOF)](../d/descent-3-oof.md): the models of Descent 3, with chunks of similar names.
- [FreeSpace ANI animation](../f/freespace-ani.md): the moving pictures of the same games.
- [POF (Sega Saturn model)](../s/sega-saturn-pof.md): another format with the same ending.

## Technical specification

After the version the file is a row of chunks: a name of four letters, a 32-bit length and the data. All numbers are stored low byte first. A text is a 32-bit length followed by its bytes. Places and directions are three floats.

**`HDR2`**, the head: radius (float), flags (32 bits; 1 allows repeated textures), number of parts. The older `OHDR` has the number of parts first, then radius and flags. Then in both: two corners of a box, the number of levels of detail and the part for each, the number of pieces of wreckage and the part for each. Later versions add the weight, the centre of weight and a matrix of 3 × 3 floats, the cuts through the hull (number, then depth and radius for each; -1 means none) and the lights (number, then place and kind for each).

**`OBJ2`**, a part: its number, radius, number of the parent (-1 for none), place relative to the parent. In the older `SOBJ` the radius comes after the place. Then the centre, two corners of a box, the name, a text of properties, the kind and the axis of turning, a 32-bit 0, the length of the surface data and the data. From 23.01 the kind and the axis of sliding stand after those of turning.

**Surface data.** A tree of records. Each begins with its number and its length, 32 bits each. Offsets count from the start of the record.

| Number | Name | Contents |
|---|---|---|
| 0 | end | |
| 1 | points | number of points at 8, number of directions at 12, start of the points at 16, from 20 on one byte for each point: how many directions it has |
| 2 | plain polygon | direction at 8, centre at 20, radius at 32, number of corners at 36, colour at 40, corners from 44 |
| 3 | polygon with texture | the same, with the number of the texture at 40 |
| 4 | division | direction at 8, point at 20, offsets of the part in front at 36 and behind at 40, two corners of a box from 56 (from version 20.00) |
| 5 | box | two corners at 8 and 20; polygons follow it |
| 6 | polygon with its box, from 23.00 | corners of the box at 8 and 20, direction at 32, texture at 44, number of corners at 48, corners from 52 |
| 7 | short division, from 23.00 | offsets of the part in front at 8 and behind at 12, box from 16 |

An offset of 0 means that there is nothing on this side. In the points record each point is three floats, directly followed by its directions, three floats each.

A corner in record 2 has a point number and a direction number of 16 bits each. In record 3 two floats for the place in the picture follow. Record 6 is the same with 32-bit numbers.

**Other chunks.** All begin with the number of entries.

| Name | Each entry |
|---|---|
| `TXTR` | name of a texture |
| `SHLD` | the shield: number of points and the points, then number of triangles, each with a direction, three point numbers and three neighbours |
| `GPNT`, `MPNT` | bank of guns or rockets: number of places, each a point and a direction, with an angle where the version has it |
| `TGUN`, `TMIS` | turret: part of the base, part with the gun, direction, number of points, points |
| `DOCK` | docking port: properties, numbers of the paths, points with directions |
| `FUEL` | engine: number of flames, properties (from 21.17), then point, direction and, from 20.05, radius of each |
| `GLOW` | lamps: shift, time on, time off, part, level of detail, kind, number of points, properties, then point, direction and radius of each |
| `SPCL` | special place: name, properties, point, radius |
| `PATH` | path: name, name of the part (from 20.02), number of points, each with place, radius and a list of turrets |
| `EYE ` | place of an eye: part, point, direction |
| `INSG` | sign of the squadron: level of detail, number of faces, number of points, the points, a shift, then three corners for each face, each with point number and place in the picture |

`ACEN` is one point, the centre for steering. `SLDC` and, from 22.00, `SLC2` hold the shield once more as a tree for finding hits. `PINF` is a text about the program that wrote the file.

## Open questions and notes

- The files of versions before 20.09 give the weight as a volume. The game works out a weight from it.
- The order of the colours in record 2 was not looked into.
- Both readers agree on the layout. Pof Tools doesn't use the lists of a division other than front and back, because its author found them unused.
- Still to find: what the versions before 19.00 look like

## Sources

- Date: no source
- [modelread.cpp](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/model/modelread.cpp)
- [modelsinc.h](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/model/modelsinc.h)
- [modelinterp.cpp](https://github.com/scp-fs2open/fs2open.github.com/blob/a1c15cc4dfa7a594298cfce05e01befbd89f8f9c/code/model/modelinterp.cpp)
- [parse.rs](https://github.com/Baezon/pof-tools/blob/902fa837908b8c6db49a7c604e6e37cfe341cade/pof/src/parse.rs)
- [README of Pof Tools](https://github.com/Baezon/pof-tools/blob/902fa837908b8c6db49a7c604e6e37cfe341cade/README.md)
