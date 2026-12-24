---
id: sicad-sqd
name: "SICAD SQD"
also_known_as: ["SICAD-GDB-Schnittstellenformat", "Siemens SICAD"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sqd", "sqd001", "sqd002"]
mime_types: []
platforms: []
developers: ["Siemens"]
first_released: "<=1993"
date_basis: "sourced limit: Bavarian rules for the exchange of map data, 25 June 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "second reader"]
---

# SICAD SQD

Text form of the drawings and maps of SICAD, a geographic information system by Siemens that has been made since 1979. German towns used it mainly for digital property maps and for the networks of utilities. The name is short for Siemens Computer Aided Design.

## How to recognise it

A text file. Each element begins with a line such as `ETYP=LI.STU=1.ENUM=17.EB=3.ST=15`. Lines that begin with `*` are comments.

## Versions and variants

- A large export can be split into several files, `name.sqd.001`, `name.sqd.002` and so on.
- Coordinates can be decimal numbers or hexadecimal numbers that begin with `Z`. PCI's reader only takes the decimal form, which SICAD writes with the option `GVA=T`.
- Bavaria used the format from 1993 for its digital property map. Its rules fix the layers, line styles and symbols.

## What opens it

| Program | What it does |
|---|---|
| [PCI Geomatica / Catalyst](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N278.html) | commercial, reads points, lines, polylines, arcs and circles; symbols and texts become points, areas are skipped |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Datenaustausch von digitalen Flurkarten](https://www.gesetze-bayern.de/Content/Resource?path=resources%2fBayVwV151542_BayVV2192-F-234-A003.PDF), part 3 of the Bavarian rules for the exchange of map data (1993, German). Chapter 2 describes the format with examples.
- [Siemens SICAD (SQD)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N278.html), which parts PCI's reader understands.

## Samples

None recorded yet. The Bavarian rules print short examples of every element.

## Original software

SICAD, later SICAD/open (Siemens, from 1979). It ran on Unix, Linux and Windows. From 1998 SICAD Geomatics sold it, from 2002 AED-SICAD. The last corrections came at the end of 2007.

## Related formats

None recorded yet.

## Technical specification

This follows the Bavarian rules. They describe only the elements that a property map needs.

**Element.** A head line and then one line for each value. In the printed examples a full stop stands where the text of the rules speaks of blanks:

```
ETYP=PG.STU=1.ENUM=7.EB=1
X.4480361.2100
Y.5551150.6400
PKZ.Y8
PNR.3001
INFO.0
IND.707356800
```

| Part of the head | Meaning |
|---|---|
| `ETYP` | kind of element. Must be there |
| `STU` | depth: 1 for an element of its own, 2 for a part of it, 3 for a part of that part |
| `ENUM` | number of the element. Must be there and be unique |
| `EB` | layer, normally 1 |
| `SM` | line style 0 to 99, normally 1. With 0 the element is not drawn |
| `ST` | line weight, normally 4. On the screen it chooses a colour |

`SM` and `ST` are left out when they have the normal value. An element is followed by its parts: a line by its two end points, an area by its lines and their points. So the same point can appear many times.

| Element | Values |
|---|---|
| `PG` point | `X`, `Y`; `PKZ` symbol and weight; `PNR` number; `INTV` number district; `INFO` kind of point |
| `LI` line | no values; two `PG` follow |
| `BO` arc | `X`, `Y` centre; `R` radius; `W` angle, at most 180, positive for anticlockwise. Two `PG` follow. A circle is made of at least two arcs |
| `FL` area | `NAM` name; `X`, `Y`; `W` angle and `SA` distance of the hatching; `FLA`. The outline follows as `LI` and `BO` |
| `TX` text | `X`, `Y`; `H` height; `W` direction; `A` alignment `L`, `M`, `R` or `Z` (centred); `M` width divided by height; `TXT` the text, up to 256 characters; `SAR` typeface; `SWI` slant, 90 for upright |
| `SY` symbol | `NAM` name in the symbol library; `X`, `Y`; `W` angle; `F` scale; `S` mirroring; `X1`, `Y1`, `X2`, `Y2` box around the symbol, relative to its place |
| `FR` parcel number | like a text, with the two halves of the number in `NR1` and `NR2` |

Every element can also have `IND`, the time of the last change in seconds since 1 January 1970.

Angles are in degrees and lengths in metres. In the Bavarian maps, X is the easting and Y the northing of the Gauss-Krüger grid.

**Records.** A `POINTER` line ties an element to a data record. The record stands at the end of the element, begins with a line `SATZTYP` and has one line for each field, with the name on the left.

PCI's page also names `LY` (polyline), `KR` (circle), `SN` (spline) and `TA` (variable text), but not their values.

## Open questions and notes

- The rules call this the interface format of the SICAD-GDB, the data base of SICAD. PCI calls the exported files SQD. That both are the same format is concluded from the equal names of the elements and commands, not from a file.
- SICAD also has a language for procedures. The editor Vim [colours it](https://github.com/vim/vim/blob/41c2ab31138b282c8bc31e6162e6d088e797ae35/runtime/syntax/sicad.vim). It is something else.

## Sources

- History: [SICAD/open](https://de.wikipedia.org/wiki/SICAD/open), German Wikipedia
- [Datenaustausch von digitalen Flurkarten](https://www.gesetze-bayern.de/Content/Resource?path=resources%2fBayVwV151542_BayVV2192-F-234-A003.PDF)
- [Siemens SICAD (SQD)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N278.html)
