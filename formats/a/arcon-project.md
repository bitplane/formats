---
id: arcon-project
name: "ArCon project"
also_known_as: ["ArCon - Projekt"]
kinds: ["vector", "3D model or scene"]
extensions: ["acp"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source; the oldest sample is from August 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["arConProject"]
opened_by: "nothing found"
status: researched
needs: ["date", "developer"]
---

# ArCon project

Houses from ArCon, a program for Windows that draws a building as walls, windows, roofs and stairs and shows it in 3D.

## How to recognise it

Begins with `ArCon - Projekt` and a zero. The extension is `.acp`.

## Versions and variants

The layout grew over the years, and the records inside got longer. The number at offset 18 is 1 in all samples. The size at the start of a record is the best sign of its age.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| ArCon (Windows, closed) | the original program |

## Documentation

None found.

## Samples

- About 180 files on [DiscMaster](https://discmaster.textfiles.com/search?format=arConProject), many of them the same

## Original software

- Versions from 1996 to 2005 on [several discs at DiscMaster](https://discmaster.textfiles.com/search?format=arConProject)

## Related formats

- `.aco` files hold the 3D objects that a project names, such as windows and furniture. They weren't looked at

## Technical specification

No description was found. This was worked out from 26 samples, dated 1996 to 2005. In all of them the length and the sum of every section fit. The walls and the doors and windows were read; the other sections only in part. The program was not run or taken apart.

Numbers are little-endian. Lengths are in metres as f32. Settings of windows, stairs and roofs are f64 in centimetres and degrees.

### Table of sections

| Offset | Type | Meaning |
|---|---|---|
| 18 | u16 | 1 |
| 20 | u32 | length of the file |
| 24 | u32 | not known |
| 28 | u32 | number of places in the table |
| 32 | u32 | not known |
| 36 | | the table, 16 bytes for each place |

| In a place | Type | Meaning |
|---|---|---|
| 0 | u16 | 0 for the first building, 16 for the second, 32 for the third, and so on |
| 2 | u16 | kind of section |
| 4 | u32 | offset, 0 for an empty place |
| 8 | u32 | length |
| 12 | u32 | the sum of all bytes of the section |

Some parts of the file aren't in the table. The storeys with their walls are the most important of them, and they stand in the first long gap after the section of kind 2. Further buildings have theirs in later gaps.

| Kind | Content |
|---|---|
| 3 | placed 3D objects, with the names of their `.aco` files |
| 6 | drawn lines |
| 10 | names of the texture pictures |
| 16 | stairs |
| 17 | roofs |
| 20 | doors and windows |
| 41 | dormers |

Most sections begin with a head of 12 bytes: u32 12, u32 0, u32 number of records. A section of 12 bytes is empty. Each record starts with its own length, which counts itself.

### Storeys and walls

These records follow each other:

1. a storey, 624, 692, 696 or 700 bytes
2. a head with the number of walls, 12 bytes and in later files 20 or 24
3. the walls, 107, 147 or 159 bytes, each followed by its sides, 193, 209, 241 or 245 bytes. A wall has two sides, or more where another wall meets it

| In a storey | Type | Meaning |
|---|---|---|
| 10 | f32 | height of the floor's lower face, counted from the ground |
| 14 | f32 | the same for the storey above |
| 18 | f32 | thickness of the floor |
| 34 | f32 | height of the storey |
| 424 | text | name, such as `Ground floor`. Old English files have `Er` in front, as in `ErGround story` |

| In a wall | Type | Meaning |
|---|---|---|
| 8 | 4 × f32 | the two ends of its middle line, x and y |
| 32 | f32 | thickness |

A side has its two end points, the numbers of the corners and its own surface: a colour and a texture.

### Doors and windows

Each has a head of 12 bytes, u32 12, 0 and a number that is 3 for windows and 2 for doors. Then:

- **Window, old:** a record of 122 bytes at 28 after the head. In it x and y are at 8, width, height and height above the floor as f32 at 44, and the name of an `.aco` file at 60 with its length before it
- **Window, new:** the record is much longer, has the text `Fenster-V00.99` and the settings of the window as f64
- **Door:** a record with x and y at 12

The place is a point on the middle line of the wall. The number of records fits the head in 24 of the 26 files. In the 14 files with both walls and openings, 1,166 of 1,198 points lie on a wall that was read, all of them in the older files. The others are probably on walls that the reader missed in the newest layout.

### Roofs and stairs

A roof is an outline, the text `Dach-V05.00` or another version, and a long list of settings, probably with a slope for each side of the outline: values such as 50, 38 and 90 degrees come back at even distances. Finished faces aren't in that section. Stairs are an outline with settings such as width and height.

## Open questions and notes

- The meaning of most settings of roofs, stairs and windows
- The head before the walls in later files, and round walls
- Sections 1, 2, 4, 9 and 11 to 57

## Sources

- <https://discmaster.textfiles.com/search?format=arConProject>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `arConProject`
