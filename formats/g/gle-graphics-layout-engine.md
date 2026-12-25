---
id: gle-graphics-layout-engine
name: "GLE (Graphics Layout Engine) script"
also_known_as: ["Graphics Language Editor"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["gle"]
mime_types: []
platforms: ["DOS", "VAX", "OS/2", "Linux", "Windows", "macOS"]
developers: ["Chris Pugmire, Department of Scientific and Industrial Research, New Zealand"]
first_released: "1987"
date_basis: "sourced: history on GLE's website"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# GLE (Graphics Layout Engine) script

The language of GLE, a program for scientific graphs and drawings. A script moves a pen over a page measured in centimetres and has special blocks for graphs with axes. GLE makes PDF, PostScript, SVG, PNG or JPEG files from it.

## How to recognise it

- Plain text. The first drawing command is `size` with a width and a height, such as `size 10 4`
- Comments begin with `!`
- Words such as `amove`, `rline`, `begin graph` and `end graph`

## Versions and variants

- Versions 3.3e and 3.3f of 1992 and later, by Chris Pugmire; 3.3h with ports to 32-bit DOS and OS/2 by Axel Rohde
- Version 4, a new program in C++ from about 2000 on, by Vincent LaBella, Jan Struyf and others
- Data for graphs lies in separate text files

## What opens it

| Program | What it does |
|---|---|
| [GLE](https://glx.sourceforge.io/) | open source program that makes pictures from the scripts, with an editor called QGLE |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Quick start](https://glx.sourceforge.io/quickstart/index.html), GLE's introduction to the language
- [User manual](https://glx.sourceforge.io/manual/index.html), unfinished on the web; it leads to the full manual as a PDF file
- [Source code](https://github.com/vlabella/GLE)

## Samples

None recorded yet.

## Original software

- GLE, first made for the scientists of the Physics and Engineering Laboratory in Lower Hutt

## Related formats

- [MetaPost mpx](../m/metapost-mpx.md) and [PGF/TikZ](../p/pgf-tikz.md) come from other drawing languages
- [GLE (AMI BIOS logo)](../g/gle-ami-bios-logo.md) has only the ending in common

## Technical specification

Text, one command per line. Capital and small letters are the same. Lengths are in centimetres; (0, 0) is the lower left corner, where the pen starts.

| Command | Meaning |
|---|---|
| `size w h` | size of the page |
| `amove x y`, `rmove x y` | move to a place, or by a distance |
| `aline x y`, `rline x y` | line to a place, or by a distance; then maybe `arrow start`, `arrow end` or `arrow both`. `curve a1 a2 d1 d2` makes a Bézier curve with the angles and distances of its control points |
| `arc r a1 a2`, `narc r a1 a2` | arc around the present place, anticlockwise or clockwise. Angles in degrees, 0 at three o'clock, 90 at twelve |
| `arcto x1 y1 x2 y2 r` | two lines with a rounded corner |
| `box w h`, `circle r`, `ellipse rx ry` | shapes, with `fill` and a colour if wanted |
| `text …`, `write …` | the rest of the line as text; the value of an expression |
| `set color`, `set lwidth`, `set font`, `set hei`, `set just` | colour, line width, font, height and alignment of text |
| `gsave`, `grestore` | keep and bring back the place and the settings |
| `begin path fill colour` … `end path` | a filled outline from lines |
| `sub name …` … `end sub` | an own command, called by its name |
| `for i=1 to 3 step 0.5` … `next i` | a loop |

**Graphs** stand between `begin graph` and `end graph`:

- `data "file.csv" d1=c1,c2` reads columns of a file as data set 1
- `let d2 = x^2 from 0 to 5 nsteps 100` makes a data set from a formula
- `d1 line color red marker fcircle key "name"` says how to draw it
- `xtitle`, `ytitle`, `scale auto` and `key` set up the axes and the legend

After the graph `xg(x)` and `yg(y)` turn values on the axes into places on the page.

## Open questions and notes

- The quick start says that angles are in radians, the manual says degrees for the commands that draw arcs. The examples in the manual fit degrees
- The full manual wasn't read; there are more commands than these

## Sources

- Date and developers: [About GLE](https://glx.sourceforge.io/about/index.html)
- [Quick start](https://glx.sourceforge.io/quickstart/index.html)
- [User manual](https://glx.sourceforge.io/manual/index.html)
- [Source code](https://github.com/vlabella/GLE)
