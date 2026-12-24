---
id: rotater
name: "Rotater points and lines"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["rot", "txt"]
mime_types: []
platforms: ["Macintosh"]
developers: ["Craig Kloeden"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["original software", "date"]
---

# Rotater points and lines

Rotater is a small Macintosh program that shows points and lines in space and turns them with the mouse. It reads a text file with one move, line or dot in each row, which is easy to write by hand or from another program.

## How to recognise it

Lines hold three numbers and a whole number. Lines that begin with `#` are comments, often at the very top. There is no fixed mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Rotater | shows the drawing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: Rotater](https://paulbourke.net/dataformats/rotater/), with the test file of the program

## Samples

None recorded yet.

## Original software

None recorded yet.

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
