---
id: 3rd-planit-layout
name: "3rd PlanIt layout"
also_known_as: ["Third PlanIt"]
kinds: ["vector", "3D model or scene"]
extensions: ["3pi"]
mime_types: []
platforms: ["Windows"]
developers: ["El Dorado Software"]
first_released: "<=2002"
date_basis: "sourced limit: an advertisement in Model Railroader, February 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# 3rd PlanIt layout

The layout file of 3rd PlanIt, a CAD program for model railways on Windows. The program draws track with curves of even transition, turnouts, land, benchwork, buildings and rolling stock in 3D. The files described here are examples from version 4.03 of about 2000.

## How to recognise it

The file begins with `52 00 00 00`. The names `TPLayer` and, as a rule, `TPLight` are in it as plain text.

## Versions and variants

The samples come with version 4.03. Other versions weren't seen.

## What opens it

3rd PlanIt. No open reader was found.

## Documentation

None found.

## Samples

- 20 layouts and models in `Examples.exe`, in the demo of version 4.03.003 on [DiscMaster, item 15604](https://discmaster.textfiles.com/browse/15604/), under `preizkus/3rd_demo.zip`

## Original software

- The demo in the same place

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the 20 samples, all of which were read to the last byte. The program was not run.

### Structure

Low byte first. Floats have 8 bytes. Lengths and heights are in metres, angles in radians anticlockwise. A string is a length byte and the characters, not ended by a zero.

The file is written with the CArchive class of Microsoft's MFC library. Every object starts with a u16 tag:

| Tag | Meaning |
|---|---|
| `FFFF` | the first object of a class: u16 version, u16 length, the name of the class, then the object |
| high bit set | an object of a class that was named before. The other 15 bits are its number |
| `7FFF` | a u32 follows and takes the place of the tag, for numbers that are too big |
| 0 | no object |

Classes and objects are counted together, from 1, in the order in which they come. So a reader has to count every object to know the classes.

The file starts with 82 as u32 and about 1,700 to 3,500 bytes of settings, such as the kinds of turnout the user has set up. Then come three lists, each a u32 count and the objects: views that were saved (`TPSnapshot`), layers (`TPLayer`), and the drawing. The settings and the views weren't worked out. A reader can look for the name `TPLayer`: the count of the layers stands 10 bytes before it. If there are saved views, one class and as many objects as there are views have to be added to the numbers.

A **layer** is a u16 number, its name, and 102 bytes.

All objects of the drawing but `TPVertex`, `TPRollingStockData` and `TPAnimationData` start with:

| Part | When | Contents |
|---|---|---|
| u32 | always | number of the object |
| u16 | always | flags |
| float | flag `1000` | probably a thickness |
| u16 | always | number of the layer |
| u32 | flag `4000` | number of the object this end is joined to |
| u32 | flag `8000` | the same for the other end |
| u32 | flag `0800` | colour: red, green, blue, 0 |
| 18 bytes | flag `2000` | a byte and a float for each end, meaning unknown |

Flag `80` is set in track. The lowest 5 bits are a kind of line; 10 to 19 are boards of the benchwork.

| Class | Contents after that |
|---|---|
| `TPPoint`, `TPOrigin` | x, y, z |
| `TPLine` | both ends as x, y, z, then 2 bytes. A board has a u32 colour before the ends, and a float after them |
| `TPCircle` | radius, start and end angle, centre x and y, height at the start, height at the end |
| `TPSpiral` | see below |
| `TPPolygon` | corners of the box around it (6 floats), u16 number of points, u16, that many `TPVertex`, u32 colour, u32 |
| `TPVertex` | x, y, z, u32 colour, u16. No number, flags or layer |
| `TPText` | the text, 12 bytes, two points, name of the font, 3 bytes |
| `TPGroup` | name, part number, 16 bytes, u16 count, u16 flags, the objects. With flag `1000` a `TPRollingStockData` follows; with `2000` a list of `TPAnimationData` and the name of the current one |
| `TPTurnout` | see below |
| `TPRuleFractal` | a plant: foot and top, a rule such as `F[+F][-F][#F]`, a name such as `Oak`, 211 bytes |
| `TPReferencePoint` | x, y, z, name |
| `TPLight` | x, y, z, three colours, name, 33 bytes |
| `TPCamera` | x, y, z, 1 byte |
| `TPRollingStockData` | two u32 numbers, 97 bytes |
| `TPAnimationData` | u32, 246 bytes, name, four u32 of which the last two are numbers of objects |

### Transition curves

A `TPSpiral` joins a straight track to a round one. Its bend grows evenly from nothing to that of the circle, which makes it a clothoid. It has 9 floats:

1. radius of the circle, R
2. length L. Positive turns to the left, negative to the right
3. direction at the straight end, going into the curve
4. centre of the circle, x and y
5. straight end, x, y and height
6. height at the circle end

At a distance s from the straight end, the direction is that of the straight track plus s²/(2RL), with the sign of L. So the whole turn is L/2R. In all the 399 spirals of the samples a curve worked out in this way ends on the circle, with an error of at most 0.000005 of the radius.

### Joined track

The two links name the objects at the ends of a track, so the file knows which tracks lead to which. Of 1,039 links between tracks that are in the samples, 957 lead to a track that starts within a millimetre. Most others lead to another copy or to nothing, probably since pieces were copied. In the figure of eight of the examples all 16 links are right and go both ways.

A track that climbs has a different height at each end, also in a circle, which then is a helix.

### Turnouts

A `TPTurnout` has two points in x, y, z, a direction, 2 bytes, a name such as `NMRA #6`, 8 floats of measures with the frog number first, two u32, 4 more floats and two part numbers. Then the tracks of its two ways follow as objects: two lines, and seven more places which each start with a byte, 1 if an object follows and 0 if not. Of the 119 in the samples, 110 fill the first two of the seven, with a line and a circle. A curved turnout has circles in place of the first two lines, and turnouts with more ways fill more places.

## Open questions and notes

- The settings at the start, the views, and the bytes marked with a number above
- How the program grows a plant from its rule. A reader can draw a line from the foot to the top
- A crane in one example has a cab, a boom and a hook that are groups inside groups, with movements such as `Boom down`. How the movement is stored wasn't worked out
- Whether later versions of the program use the same records

## Sources

- 20 examples from the demo of version 4.03.003 on DiscMaster (item 15604)
- Checked with a reader written for this page; four layouts were drawn from above, with their tracks, land, buildings, trees and texts in the right places. Two texts in one layout give the radius of tracks as 30 and 33 inches, and the file has 0.762 and 0.8382
- [Model Railroader, February 2002: advertisement](https://archive.org/details/model-railroad-feb-2002)
