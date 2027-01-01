---
id: arcon-project
name: "ArCon project"
also_known_as: ["ArCon - Projekt"]
kinds: ["vector", "3D model or scene"]
extensions: ["acp"]
mime_types: []
platforms: ["Windows"]
developers: ["mb Software"]
first_released: "<=1996"
date_basis: "sourced limit: the oldest sample is from August 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["arConProject"]
opened_by: "original software"
status: researched
needs: ["date"]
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

No description of the file was found.
- [ARCON User Guide](https://archive.org/details/manualzilla-id-6894536) (2013), by Eleco, about its English version of the program. It says that projects end in `.acp`, not how they are built

## Samples

- About 180 files on [DiscMaster](https://discmaster.textfiles.com/search?format=arConProject), many of them the same

## Original software

- Versions from 1996 to 2005 on [several discs at DiscMaster](https://discmaster.textfiles.com/search?format=arConProject)
- [ArCon Domus 3D](https://archive.org/details/arcondomus), a CD by mb Software with ArCon 2.0, at the Internet Archive. Not opened for this page

## Related formats

- `.aco` files hold the 3D objects that a project names, such as windows and furniture. They weren't looked at

## Technical specification

No description was found. This was worked out from 26 samples, dated 1996 to 2005, and 16 test drawings made in ArCon+ 5.04 with known sizes. In all 42 the sums fit, every storey was read to its last byte (102 storeys), and all 1,244 doors and windows lie on a wall. The settings of stairs, roofs and dormers agree with the numbers typed for the test drawings. They come from version 5.04 and older versions differ. The program wasn't taken apart.

Numbers are little-endian. Lengths are in metres as f32. Settings of windows, stairs and roofs are f64 in centimetres and degrees.

### Table of sections

| Offset | Type | Meaning |
|---|---|---|
| 18 | u16 | 1 |
| 20 | u32 | length of the file |
| 24 | u32 | not known |
| 28 | u32 | number of places in the table, without the last four |
| 32 | u32 | the sum of all bytes of the table |
| 36 | | the table, 16 bytes for each place. Four more places follow the number at 28 |

| In a place | Type | Meaning |
|---|---|---|
| 0 | u16 | 0 for the first building, 16 for the second, 32 for the third, and so on |
| 2 | u16 | kind of section |
| 4 | u32 | offset, 0 for an empty place |
| 8 | u32 | length |
| 12 | u32 | the sum of all bytes of the section |

Kind 4 lists the storeys of one building, so there is one for each building: u32 number of storeys, then for each one u32 its index from 0, u32 offset, u32 length and u32 the sum of its bytes. The storeys follow right after the list. They have no place in the table.

| Kind | Content |
|---|---|
| 3 | placed 3D objects, with the names of their `.aco` files |
| 4 | list of storeys |
| 6 | guidelines |
| 8 | dimensions, without the figure |
| 9 | texts |
| 10 | names of the texture pictures |
| 16 | stairs |
| 17 | roofs |
| 18, 19 | supports, chimneys |
| 20 | doors and windows |
| 22, 23 | cutouts in ceilings, in walls |
| 25 | skylights |
| 26, 28, 29 | names of rooms, buildings, apartments |
| 32 | plot and high points |
| 36 | sections |
| 40 | beams |
| 41 | dormers |
| 46 | windows of dormers |
| 53 | blocks of the first building. Those of the second one are kind 54 with 14 in the first two bytes, as the two numbers are one u32 that goes up by 16 for each building from 0x35FFFE |
| 56 | the last number that was given to anything, a u32 at 8. |

Kinds 8, 9, 18, 19, 22 to 29, 32, 36, 40, 46 and 53 were named from one or two objects each in the test drawings.

Most sections begin with a head of 12 bytes: u32 12, u32 0, u32 number of records. A section of 12 bytes is empty. Each record starts with its own length, which counts itself.

### Storeys and walls

A storey holds these records in order:

1. the storey, 525, 619, 624, 692, 696 or 700 bytes
2. the head of the walls: u32 its own length, u32 0, u32 number of walls. A head of 20 bytes goes on with u32 length of all walls and u32 length of the virtual walls. One of 24 bytes has also u32 length of a last part
3. the walls, 103, 107, 147, 159 or 210 bytes, each followed by its sides, 189 to 271 bytes
4. the virtual walls, which divide rooms and have no body: u32 12, u32 length of this part, u32 number. Each has 68 bytes, with 68 at 0, its whole length at 4 and the two ends at 12, and then a wall and sides as above
5. the last part, 154 bytes in the five storeys that have it. It holds a font

A wall that stands alone has four sides, as its ends count. Between two other walls it has two. A round wall is saved as straight pieces, and nothing was found that says it was round.

| In a storey | Type | Meaning |
|---|---|---|
| 9 | u8 | number of the storey, which other records name. It isn't the order: here 1 is the ground floor, 2 the first floor and 3 the cellar |
| 10 | f32 | height of the floor's lower face, counted from the ground |
| 14 | f32 | the same for the storey above |
| 18 | f32 | thickness of the layers on top of the slab |
| 22 | f32 | thickness of the ceiling |
| 26 | f32 | depth of a suspended ceiling |
| 30 | f32 | from the floor's lower face up to the walking height |
| 34 | f32 | height of the storey |
| 8 | u8 | 3 for the ground floor, 5 for an attic. With 6 the storey keeps its own name, and with the others the program names it |
| 619 | u32 | one bit, which is the one that the number at 9 says |
| 691 | u32 | its own number, as in kind 56 |
| 424 | text | name, such as `Ground floor`. Old English files have `Er` in front, as in `ErGround story` |

| In a wall | Type | Meaning |
|---|---|---|
| 8 | 4 × f32 | the two ends of its middle line, x and y |
| 32 | f32 | thickness |
| 24, 139 | u32 | its place among the walls of the storey, from 0 |
| 143 | u32 | its own number, as in kind 56 |

A wall has no height of its own, only that of its storey. A side has its two end points, the numbers of the corners and its own surface: a colour and a texture.

| In a side | Type | Meaning |
|---|---|---|
| 8 | u32 | the room that it faces, which is the u32 at 20 in the room's record of kind 26, or 0 |
| 12, 28 | 2 × f32 | its ends, with the wall on the left |
| 20, 36 | 2 × u32 | the two walls that meet at each end, by their places in the storey |
| 44, 91, 138 | | three surfaces of 47 bytes. The last is the one that shows |
| 205 | u32 | its own number |

A surface has a colour as 3 × f32 at 2. At 36 is a byte that isn't 0 if it has a picture, and at 35 the picture's number.

### Doors and windows

Each has a head of 12 bytes, u32 12, 0 and a number that is 3 for windows and 2 for doors. A door's record follows at once. A window has 28 more bytes before its record. The names of library shapes stand after the record. Lengths vary with the version, but in all files the place is the **middle** of the opening, on the middle line of the wall.

| In a door | Type | Meaning |
|---|---|---|
| 0 | u32 | length: 86, 90, 142, 394 or 470 |
| 12 | 2 × f32 | x and y |

In a record of 394 bytes there is more:

| In a door of 394 bytes | Type | Meaning |
|---|---|---|
| 8 | u32 | number of the storey |
| 64, 68 | 2 × f32 | how far the left and the right leaf are open, in radians. 0 is shut. The plan shows the leaf that far open |
| 72, 76 | 2 × f32 | width and height |
| 80 | u8 | 1 if it opens outwards |
| 81 | u8 | 1 if the hinge is at the other end |
| 86 | u32 | own number |
| 142 | f32 | height above the floor |
| 406 | 2 × u32 | lengths of the two names that follow at 418, with their zeros. The second is 0 if there's only one |

The names are of library files, first the frame and then the leaf, such as `aztr01.aco` and `azt01.aco`.

With 0 at 80 and 81, a door in an outer wall opens to the inside, and its hinge is at the left end as seen from outside. Which way the wall was drawn doesn't matter. Outer walls are the ones with the outside on one side of them, going by all the walls that are joined together. A wall can be an outer one for only part of its length. In a wall with rooms on both sides, or with none, the door opens to the left of the way from the start of the wall to its end, with the hinge at the end that's nearer to the start. With 1 at 80 it's turned half round, so the hinge is at the other end as well. 1 at 81 then moves only the hinge.

| In a window | Type | Meaning |
|---|---|---|
| 0 | u32 | length, from 122 to 2,237 |
| 4 | u32 | number of the storey |
| 8 | 2 × f32 | x and y |

In a window with a library shape, a record of about 481 bytes has width, height and height above the floor as f32 at 56, and the name of the `.aco` file at 72 with its length before it. In the oldest record, 122 bytes, the three sizes are at 44 and the name at 60. A window from the window designer has the text `Fenster-V00.99` and its settings as f64. One project can have both kinds.

The height above the floor counts from the walking height. The program's own window counts from the lower face of the floor, so it shows more, by the value at 30 of the storey.

### Stairs

The records have u32 161 at 0, the storey at 8, number of points at 12, length of the outline at 16, the kind at 24 and the outline as f32 at 28. The settings follow. Offsets here count from the end of the outline, and all are f64 in centimetres or degrees.

| Kind | Height | Width | Steps | Tread | Others |
|---|---|---|---|---|---|
| 0, 1 straight, wood or concrete | 325 | 373 | 381 | 389 | length 333, rise 405 |
| 2 L with landing | 325 | 389 | 397 and 405 | 413 | |
| 4 U with landing | 325 | 389 | 397 and 405 | 413 | landing 453 |
| 6 L with winding steps | 333 | 389 | 405 | 413 | lengths 341 and 349, rise 461 |
| 8 curved | 333 | 373 | 389 | 397 | radius 413, angle 421 |
| 12 spiral | 333 | 405 | 413 | 421 | angle 341, start angle 349, rise 437, newel 533 |
| 13 ramp | 437 | 365 | | | depth 341, covering 349, length 357 |

This rests on one stair of each kind.

### Roofs and dormers

A roof has an outline as f32, and right after it the text `Dach-V05.00` with the settings. Older files have `Dach-V01.00` or `Dach-V02.00`, and their settings weren't compared. The kind is a u32 72 bytes before the outline: 0 gable, 1 pent, 2 hipped, 3 part-hipped, 4 mansard gable, 5 mansard hipped, 6 barrel, 7 free outline.

| From the text | Type | Meaning |
|---|---|---|
| 756 | 12 × f64 | overhang, pitch and height at the wall, for the two sides and the two ends. A mansard or barrel roof has its upper slope in place of the second side. All 0 for a free outline |
| 1236 | | the sides of the outline, 208 bytes each, and 152 more for each further slope |

In a side, the overhang is an f64 at 0, the start corner 2 × f64 at 16 and the pitch an f64 at 104. A pitch of 90 is a gable end.

A dormer has the storey at 8, its front line as 4 × f32 at 28 and the text `GAUBEN-V01.00`. From the text on:

| Offset | Type | Meaning |
|---|---|---|
| 14 | u32 | 1 flat, 2 pitched, 3 triangular, 4 trapezium, 5 hipped, 6 barrel, 7 bat, 8 terrace |
| 166 | f64 | pitch |
| 174 | f64 | height |
| 190, 206 | f64 | overhang at the front, thickness of the walls |
| 310 | f64 | width |
| 326, 342, 358 | 2 × f64 | for the two sides: overhang, pitch, height of the eaves |
| 382, 390 | f64 | height of the arch, width of the wings |
| 526 | 3 × f64 | window: width, height, height above the floor |

**The finished faces of a roof aren't in the file.** The test drawing with eight roofs has no room for them outside the settings, and the height of a ridge isn't in it as a number. A reader has to work them out from the outline, pitch and overhang. Stairs and dormers were found only as settings too.

### What the program accepts

These were found by opening changed and made files in version 5.04.

- It warns that a project is corrupted if any of the sums is wrong. After that it may not open anything else until it's started again.
- New walls are simplest with exactly four sides that go all the way round, 0 for the walls that meet there, 0 at 24 and 139, and 1 in each of the three u32 at 91. The program then joins the corners and cuts the sides where other walls meet them. With more sides, or with an open line of them, walls are missing or crooked. If a wall is taken out, the places in the sides of all the others are wrong, and some of them don't show.
- A room only keeps its name if the sides round it have its number at 8. If they don't, it's called "Room 1" and so on.
- A designed window needs no names of library files. A door does. If the file of the frame isn't there, there's no door and no hole. If only the one of the leaf isn't there, there's a frame in a hole. There's no message, and a door without its frame is gone when the project is saved again.
- Doors and cutouts where another wall joins theirs are left out, and are gone when the project is saved again.
- The names of textures in kind 10 can be empty.
- A block without any height whose outline is only there and back, so it has two corners, is a thin black line on the plan. 5,000 of them opened. No other record is only a line: "Insert transparency" keeps only the name of a file, guidelines are endless, and virtual walls take part in finding rooms.
- A text of kind 9 is always level, whatever angle its font has.

## Open questions and notes

- The other settings of roofs, stairs and dormers, and the settings of designed windows
- Settings in versions before 5.04
- u32 at 24, which grows with the drawing
- Sections 1, 2, 11, 12, 24, 30, 31, 35, 43, 44 and 55

## Sources

- <https://discmaster.textfiles.com/search?format=arConProject>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `arConProject`
- [ArCon Domus 3D](https://archive.org/details/arcondomus)
- [ARCON User Guide](https://archive.org/details/manualzilla-id-6894536)
