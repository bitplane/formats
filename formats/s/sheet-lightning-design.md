---
id: sheet-lightning-design
name: "Sheet Lightning design"
also_known_as: ["Sheet Lightning group", "Sheet Lightning parameter file"]
kinds: ["3D model or scene"]
extensions: ["grd", "grp", "par"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["RevCAD"]
first_released: "1990"
date_basis: "sourced limit: the maker's readme, which says the program was in use since then"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# Sheet Lightning design

Pipes, cones, ducts and adapters of sheet metal, from Sheet Lightning, a DOS program by RevCAD of Nottinghamshire. The pieces are placed and joined in 3D, and the program unfolds each into a flat pattern.

There are three kinds of files, all text:

| Ending | What it is |
|---|---|
| `.grd` | a design |
| `.grp` | a group, for adding to designs. The layout is the same |
| `.par` | the sizes of the group with the same name that a user may change |

**The file holds only the recipe:** the axis, diameters and seam of each piece, and which piece is joined to which. The cuts between pieces and the flat patterns are not in it. A reader has to work them out, and the rules are below.

## How to recognise it

The first line of a `.grd` or `.grp` is `GRD`. The second is the version of the program, such as ` 3.60000000000000E+0000`. Lines end with CR LF.

A `.par` begins with `Title:`.

All three endings are used by many other programs.

## Versions and variants

Files of versions 1.1 to 3.6 were read. Two differences are known:

- the seven matching lines of a piece are there from version 2.3 on
- in 1.1 and 1.2 the corners of a piece have a radius in place of the roundness

## What opens it

| Program | What it does |
|---|---|
| Sheet Lightning (DOS, closed) | the original program |

No open reader was found.

## Documentation

The manual comes with the program. It describes the use, not the files.

## Samples

The package below has 66 designs, 28 groups and 28 parameter files.

## Original software

- [`sheet360.zip`](https://discmaster.textfiles.com/browse/10267/CICA%2032%20For%20Windows%20CD-ROM%20%28Walnut%20Creek%29%20%28August%202000%29%20%28Disc%204%29.iso/disc4/cad/sheet360.zip) is version 3.60, shareware of June 2000. Without registration it saves everything, but exports at most two pieces

## Related formats

- [MetalMan part](../m/metalman-part.md) works the other way round. It stores the flat sheet with its thickness and bends

## Technical specification

Checked on 40 files of version 3.6 with known contents and on the maker's 94, all read to the last line. Shapes were compared with the program's own 3D DXF, and cuts and patterns with its pattern DXF. "Seen" means that it's always so in these files but was not varied.

### Basics

- One value to a line. Real numbers look like ` 1.50000000000000E+0002`, whole numbers like `12`
- A line with only `*` is an unused place. An empty line is an empty name, an unused place or the end of a piece
- Lengths have no unit. In HP-GL the program makes 1 of them 1 mm
- Positions are x, y, z with z up. Angles are in radians
- There is no thickness of the sheet and no allowance for seams or bends

### The file

| Lines | Meaning |
|---|---|
| 1 | `GRD` |
| 1 | version |
| 3 | size of the room in x, y and z. Pieces may stick out of it. In a `.grp` it's shrunk to fit |
| 1 | number of pieces |
| varies | the pieces |
| 5 for each piece | its state, then four `*` |
| 8 | `*` |
| 1 | number of things on the sheet |
| 20 for each | the things on the sheet |

State 1 is a piece shown only as a construction line. 2 is an outline. 4 means that the cut or the pattern had been worked out when the file was saved. 3 is in the maker's files only, and its meaning isn't known.

Don't use 2 and 4 to decide whether to show a cut. The program itself ignores the difference: it opens a design with 4 as whole pieces, and saves it again with 2.

### A piece

| Lines | Meaning |
|---|---|
| 1 | number, used by the joints |
| 1 | name, may be empty |
| 1 | kind, see below |
| 2 | diameter at end 1 and at end 2 |
| 1 | sides: 0 round, n for a regular piece with n sides, 8 with four corners |
| 1 | angle of the seam |
| 3 | P1, centre of end 1 |
| 3 | P2, end of the axis |
| 3 | P3, centre of end 2. It differs from P2 only in an oblique piece |
| 1 | three numbers with spaces between: 0, 2π, and the step round the curve: π/12 in new files, 3 to 15 degrees in the maker's |
| 3 | colours |
| 1 | 1 if the piece has four corners |
| 1 | 0, in a few of the maker's files 1. Not known |
| 1 | 1 if the piece is oblique. Not reliable: it's 0 for two old pieces whose P3 is slightly off P2 |
| 8 | `*` |
| 26 | the corners, only if the piece has them |
| 7 | matching, from version 2.3 on |
| varies | three lists of joints: on the side, at end 1, at end 2 |
| 1 | empty |

| Kind | Piece |
|---|---|
| 1 | round pipe or cone |
| 2 | cone, in the maker's files only |
| 3 | regular, any number of sides |
| 5 | rectangular |
| 6 | adapter, such as square to round |
| 8 | oval |
| 9 | rectangular with rounded corners for folding |

The shape follows from the diameters, sides and corners, so the kind isn't needed for drawing.

P1 to P2 is at right angles to both ends. In an oblique piece end 2 is shifted sideways to P3.

### Corners

| Lines | Meaning |
|---|---|
| 1 | `4` |
| 2 | empty. In versions 1.1 and 1.2 a radius for each end |
| 2 | roundness of end 1 and end 2. In 1.1 and 1.2 `*` |
| 2 | `*` |
| 8, five times | angle at end 1, angle at end 2, 1, 1, four `*` |

Take an end whose corners are arcs of diameter d, with their centres w apart across and h apart in height:

- the diameter D of the piece is √(w² + h²) + d, its size over the corners
- the roundness is d / D
- with a = atan(w / h), the five angles are -a, a, π - a, π + a and 2π - a

For reading, the centres are (D - d) / 2 from the axis at these angles. Roundness 0 is a sharp rectangle. With roundness 1 the end is a circle, and the angles mean nothing: they are 0 in newer files and can be anything in old ones.

### Matching

The first two of the seven numbers are the pieces that end 1 and end 2 were matched to in size, or 0. The new diameter is already in the piece, so nothing has to be done. The fourth is 1 if both diameters were changed and 2 otherwise. The others are always 0, 0, 1 and 1 in that order.

### Joints

Each list starts with its number of joints. A joint has 9 lines:

| Lines | Meaning |
|---|---|
| 1 | kind |
| 1 | number of the other piece |
| 1 | where on the other piece: 0 its side, 1 or 2 that end |
| 1 | how far along this piece, 0 at P1 and 1 at P2 |
| 1 | 0 |
| 4 | `*` |

| Kind | Joint |
|---|---|
| 2 | two pieces cross. In the maker's files only |
| 3 | end to end |
| 4 | this end stands on the side of the other |
| 5 | the end of the other stands on the side of this one |

Each joint is in both pieces. The number for how far along can be out of date: it was wrong in 8 of 86 joints of kind 5. Use the places of the axes.

A bend made of segments is a row of separate pipes joined end to end. Nothing marks it as a bend.

### Things on the sheet

The user can place patterns and views on a sheet for output. Only the place is stored, never the pattern.

| Number | Meaning |
|---|---|
| 1 | piece, or 0 for a view of the whole design |
| 2 | 1, or 2 in five of the maker's. Perhaps a part of the pattern |
| 3, 4 | x and y of the upper left corner, from that of the sheet, with y down |
| 5 | turn around that corner, anticlockwise |
| 6 | 1 a pattern, 2 a view |
| 7 | 3, 4 or 5 for a pattern and 0 for a view. Not known |
| 10 | scale, 1 for patterns |

The numbers 8, 9, 11 and 12 look like leftovers of memory. Eight `*` follow.

### The shape

Let a be the direction from P1 to P2. "Up" is z made perpendicular to a. For an upright piece it's -x if a points up and +x if a points down. "Side" is up × a. A point at angle t and radius r is

centre + r · cos t · up + r · sin t · side

with P1 or P3 as the centre. A piece is a set of straight lines from end 1 to end 2, called rulings here.

- **Round:** rulings at t = seam, seam + step and so on, with r = D / 2
- **Regular:** D is the size over the corners. The middle of the first side is at t = seam. Each side is divided every step, counted from its first corner
- **With corners:** the outline starts in the middle of the top. Each quarter is half a flat, a corner arc and half of the next flat. The arc is divided evenly by the step. A flat is divided from its middle at tan(j · step) of its half length. Point n of one end belongs to point n of the other

This gives the points of twelve exported pieces to the last digit of the DXF.

### Cuts at the joints

Neither the cut nor the hole is in the file. After opening, the program shows whole pieces that run through each other, until it's told to cut. That they are cut follows from the joint, not from the state.

- **End to end:** each ruling ends where it meets the surface of the other piece
- **End on a side:** each ruling of the branch ends where it meets the surface of the main piece, on the near side. The main piece gets a hole along the same curve
- If the hole reaches the seam, it becomes part of the outline of the pattern

The surface to cut with is the true cylinder or cone, not the one made of flat strips. The pattern files of eight joined pairs were folded back into space, and the points of every cut and hole lie on the other piece's surface within 0.00002. One cut was left out, that of a cone so slim that its ring is hundreds of metres wide. A hole has points on the main piece's own rulings and on those of the branch, up to 51 in all.

A ruling can just touch the other surface, as with two pipes of one diameter. Allow for that when looking for the crossing.

Pieces with corners can be joined too. No cut of theirs was checked.

### The flat pattern

End 1 is at the top, the seam at both sides, and the outside faces the viewer. The program can also give the mirror image.

- **Pipe:** x = D / 2 · t with t counted from the seam, y = -s with s the distance along the pipe. The width is π · D, not the length of 24 chords
- **Cone:** with L the length of the axis, Δ half the difference of the diameters and S = √(L² + Δ²), the pattern is part of a ring. Its radii are D1 / 2 · S / Δ and D2 / 2 · S / Δ, its angle 2π · Δ / S
- **With corners:** the triangles between neighbouring rulings are laid side by side. A step round a corner counts as a piece of arc

The pipe and cone rules agree with the exports to 0.0001. For pieces with corners only the length of the edges was checked. It fits for five of six. In a square to round adapter the two edges together are 0.05 longer than they should be, on 1111.

### Parameter file

```
Title:Branch pipe

Group:ELEMENT Element:2
Field:Diameter
Field:Length
```

- `Group:ELEMENT Element:n` begins the sizes of one piece
- `Group:RELATIVE Element:n Element:m` begins those between two joined pieces
- `Field:` has the name of a size, such as `Diameter-1`, `Offset` or `Taper`. There is no value: it comes from the `.grp`

There are no formulas. When a size is changed, the group is saved with new diameters and places. In two places of the maker's files a line names a piece that the group doesn't have.

## Open questions and notes

- Whether a construction line that is joined to a piece still cuts it
- The colours, the second of the three flags and state 3
- The radius in versions 1.1 and 1.2. Only two pieces have it, so whether it's a plain length is a guess
- Crossing pieces, joint kind 2
- Patterns of oblique pieces, which the unregistered program doesn't export
- The seventh number of a thing on the sheet

## Sources

- <https://discmaster.textfiles.com/browse/10267>
- Experiments with the program
