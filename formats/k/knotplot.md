---
id: knotplot
name: "KnotPlot knot and link"
also_known_as: ["KnotPlot binary format"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["k"]
mime_types: []
platforms: []
developers: ["Rob Scharein"]
first_released: "<=1995"
date_basis: "sourced limit: KnotPlot's manual counts files on 28 August 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# KnotPlot knot and link

Format of KnotPlot, a program by Rob Scharein that draws mathematical knots and links in space. A file holds the corner points of one or more closed or open strings.

## How to recognise it

- The first 12 bytes are the text `KnotPlot 1.0`
- Usual ending `.k`

## Versions and variants

KnotPlot chooses the kind of coordinates when it saves: 32-bit floating point, 16-bit whole numbers (most of the files that came with the program), 8-bit whole numbers, or plain text. Its manual counts at least 22 formats of the program in all; this page is about the main one.

## What opens it

| Program | What it does |
|---|---|
| [KnotPlot](https://knotplot.com/) | the original program |
| [Regina](https://github.com/regina-normal/regina/blob/1311f5abd0aff67896a976012588d300429298ef/engine/link/knotplot.cpp) | mathematics program, reads the points as a spatial link |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KnotPlot File Formats](https://knotplot.com/manual/FileFormats.html), by the maker of the program
- [KnotPlot manual](https://knotplot.com/doc/KnotPlot-Manual.pdf), with the kinds of coordinates
- [knotplot.cpp](https://github.com/regina-normal/regina/blob/1311f5abd0aff67896a976012588d300429298ef/engine/link/knotplot.cpp), Regina's reader
- [clkConformationBfacf3.cpp](https://github.com/garden-of-delete/recombo_public/blob/6f68fc1e23477ce10b4c859defa886e21e6ea064/src/clkConformationBfacf3.cpp), Recombo's writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are big-endian: Regina reads and Recombo writes them so, the official page doesn't say.

### Header

Free text that begins with `KnotPlot 1.0` and ends at a form feed (byte 12). Exactly one more byte follows, usually a line feed.

### Fields

After the header come fields. Each starts with a name of four characters, and the case of the first two letters tells how much data follows.

| First two letters | Data |
|---|---|
| both small | none |
| large, small | 4 bytes |
| both large | a 32-bit length, then that many bytes |

A reader can therefore skip every field that it doesn't know. The last field must be `endf`.

| Field | Meaning |
|---|---|
| `comp` | a new component (string) begins |
| `LOCF` | points, three 32-bit floats each |
| `LOCD` | points, three 64-bit floats each |
| `LOCS` | scale and offsets, then points with three unsigned 16-bit numbers each |
| `LOCC` | points in 8-bit numbers |
| `Attr` | 32 flags. Lowest bit 1: the component is closed, 0: it is open. Without this field it is closed |
| `NAME` | name of the content |
| `COLR` | red, green and blue of the component |
| `Mcyl` | width of the string |
| `IDEN` | how the parts of a knotted graph are joined |
| `THOL` | how a tangle holder is built |
| `COMM` | a command for KnotPlot |
| `META` | pairs of names and values |
| `Date` | a date |
| `endf` | end of the file |

`VIEW`, `FRAC`, `CELT`, `Twst`, `Iter`, `WORM` and `DNAL` are named on the official page without a description.

A component may have several coordinate fields one after another; their points belong together.

### LOCS

The first 16 bytes are four 32-bit floats: scale, then the offsets for x, y and z. A coordinate is the stored number times the scale plus the offset. The official page only says that scale and offsets are there; their order was found by Regina's authors from files.

### LOCC

The manual says that these files are half as big as with `LOCS` and serve for collections of animations. Regina's authors believe that the bytes are signed steps from point to point, after a scale and a start point, but weren't sure and left it out.

## Open questions and notes

- The official page offers two small example programs, `kpfsnoop.cpp` and `unknot.cpp`; both addresses are dead
- Recombo writes several knots into one file, each with its own header and a line feed after `endf`

## Sources

- [KnotPlot File Formats](https://knotplot.com/manual/FileFormats.html)
- [KnotPlot manual](https://knotplot.com/doc/KnotPlot-Manual.pdf)
- [knotplot.cpp](https://github.com/regina-normal/regina/blob/1311f5abd0aff67896a976012588d300429298ef/engine/link/knotplot.cpp)
- [clkConformationBfacf3.cpp](https://github.com/garden-of-delete/recombo_public/blob/6f68fc1e23477ce10b4c859defa886e21e6ea064/src/clkConformationBfacf3.cpp)
