---
id: stare-eo-workshop-drawing
name: "Stare-EO Workshop drawing"
also_known_as: ["STW"]
kinds: ["vector"]
extensions: ["stw"]
mime_types: []
platforms: ["DOS"]
developers: ["N.E. Thing Enterprises"]
first_released: "<=1992"
date_basis: "sourced limit: the program's files at the Internet Archive are from 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# Stare-EO Workshop drawing

Drawings of Stare-EO Workshop, a DOS program that makes single-image stereograms: pictures of repeated patterns that show depth when you look through them. The drawing holds the shapes and how far each one stands out. The finished stereogram isn't in it.

## How to recognise it

The file starts with the text `Stare-EO Workshop drawing rB`, then `0D 0A 1A`. All four files of the program that were opened start this way, and TrID's list gives the same bytes from 3 files.

The size is always 33 bytes plus a multiple of 196.

## Versions and variants

`rB` in the first line is probably the revision of the format. No other one was seen.

The program's settings are in a different file, `.cfg`, which starts with `Stare-EO Workshop configuration file.` in TrID's list.

## What opens it

| Program | What it does |
|---|---|
| Stare-EO Workshop 1.20 and 1.21 (DOS, closed) | the program itself. By its readme, version 1.20 also takes in any [PCX](../p/pcx.md) picture |

## Documentation

No description by the maker was found.

- [North Texas PC News, June 1994](https://archive.org/details/north-texas-pc-users-group-1994-06): a review of version 1.21. At each start the program asks a question that only someone who can see its pictures in depth can answer

- [Stare-EO Workshop, `READ.ME`](https://archive.org/details/stare-eo-workshop): on the disk. It tells about the changes in the program, not about the file
- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/stw-drw.trid.xml) and [of the settings](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cfg-stw.trid.xml)

## Samples

- `BJ.STW`, `CHECKERS.STW`, `HELI.STW` and `TEST.STW` come with the program, in the ZIP file of the [item at the Internet Archive](https://archive.org/details/stare-eo-workshop)

## Original software

- [Stare-EO Workshop 1.20 and 1.21](https://archive.org/details/stare-eo-workshop) at the Internet Archive: a disk image and a ZIP file

The program was not run for this page.

## Related formats

- [PCX](../p/pcx.md): pictures the program can take in

## Technical specification

No description was found. This was worked out from the four samples, 51 shapes in all. The lengths agree in all of them. Width and height are those of the frame in 50 of them. In the text `UNDERHILL` they are a little smaller: 510 × 94 in a frame of 522 × 95.

Numbers have the low byte first. After the 31 bytes of the first line come 2 zero bytes, then the shapes. Each takes 196 bytes, whatever its size. What stands after its real end is left over from the memory of the program and means nothing.

| Offset in the shape | Type | Meaning |
|---|---|---|
| 0 | 6 bytes | 0 in all samples |
| 6 | u16 | length of the used part, counted from here |
| 8 | u8 | kind: 0 a plain shape, 1 a polygon, 2 text |
| 9 | u8 | 1, 2, 5, 7 or 8 in the samples. Probably the colour |
| 10 | u16 | number of points of a polygon, otherwise 0 |
| 12 | 4 × u16 | left, top, right, bottom |
| 20 | 2 × u16 | width, height |
| 24 | u16 | 0, 1 or 2, not known |
| 26 | i16 | 1, 10 or -10. Probably the depth |
| 28 | u16 | 0 or 2, not known |
| 30 | | points or text |

The frame counts in pixels, and the samples stay within 640 × 480.

**Polygon:** each point is x and y as u16, in tenths of a pixel. The last point is the same as the first.

**Text:** 6 bytes that weren't worked out, probably with the font and size, then the text with a zero byte at its end. The two texts in the samples are `B.J.` and `UNDERHILL`.

The last 8 bytes of a plain shape or a polygon are two addresses in the memory of the program, for the shapes before and after it. A reader can skip them.

## Open questions and notes

- What kind 0 looks like: a rectangle or an ellipse. All samples of it only give a frame
- The colours, the numbers at 24 and 28 and the six bytes before a text

## Sources

- [Stare-EO Workshop, `READ.ME`](https://archive.org/details/stare-eo-workshop)
- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/stw-drw.trid.xml)
- [of the settings](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cfg-stw.trid.xml)
- [North Texas PC News, June 1994](https://archive.org/details/north-texas-pc-users-group-1994-06)
