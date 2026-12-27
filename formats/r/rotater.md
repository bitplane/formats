---
id: rotater
name: "Rotater points and lines"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["rot", "txt"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Craig Kloeden"]
first_released: "<=1994"
date_basis: "sourced limit: the file dates of version 2.0"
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

# Rotater points and lines

Rotater is a small Macintosh program that shows points and lines in space and turns them with the mouse. It reads a text file with one move, line or dot in each row, which is easy to write by hand or from another program.

## How to recognise it

Lines hold three numbers and a whole number. Lines that begin with `#` are comments, often at the very top. There is no fixed mark.

The drawings that came with the program have no ending. Their Macintosh type is `TEXT` and their creator `KrOt`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Rotater | shows the drawing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: Rotater](https://paulbourke.net/dataformats/rotater/), with the test file of the program
- [HyperLib, January 1995](https://archive.org/details/HyperLib-1994-01) (in Japanese), page 136: describes the program

## Samples

- The folder `Rotater Files` beside version 2.0 on disc 2 of [HyperLib 1994, number 4](https://archive.org/details/hyperlib-1994-no-4) has 49 drawings, and the one beside version 3.0 on disc 2 of [October 1995](https://archive.org/details/hyperlib-1995-october) has more than 80. They were not opened

## Original software

The discs of the Japanese magazine HyperLib have several versions. Each item has a text file with the list of the disc:

- Rotater 2.0 (October 1994) on disc 2 of [1994, number 4](https://archive.org/details/hyperlib-1994-no-4), in the folder `PDS`
- Rotater 2.3 (February 1995) on disc 2 of [July 1995](https://archive.org/details/hyperlib-1995-july)
- Rotater 2.7 (April 1995) on disc 1 of [August 1995](https://archive.org/details/hyperlib-1995-august)
- Rotater 3.0 (May 1995) on disc 2 of [October 1995](https://archive.org/details/hyperlib-1995-october)

None of them was opened for this page.

## Related formats

[Geom (Paul Bourke)](../g/geom-paul-bourke.md) is another list of lines and faces with one object in a row.

## Technical specification

Each line is `x y z c`. Anything after the fourth value is ignored, as are empty lines.

| c | Action |
|---|---|
| 0 | go to the point without drawing |
| above 0 | draw a line from the last point to this one in colour c |
| below 0 | draw a dot in colour −c |

| Number | Colour |
|---|---|
| 1 | red |
| 2 | green |
| 3 | blue |
| 4 | yellow |
| 5 | purple |
| 6 | cyan |
| above 6 | white |

The comments at the top, up to the first empty line, are shown to the user as a description. The program scales the drawing to its window and turns it about the point 0, 0, 0.

## Open questions and notes

- The description does not tell the direction of the axes.

## Sources

- [Paul Bourke: Rotater](https://paulbourke.net/dataformats/rotater/)
- Date, Macintosh type and creator: the list of disc 2 of [HyperLib 1994, number 4](https://archive.org/details/hyperlib-1994-no-4)
- [HyperLib, January 1995](https://archive.org/details/HyperLib-1994-01)
