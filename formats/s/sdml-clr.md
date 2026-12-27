---
id: sdml-clr
name: "Spatial Data Modelling Language (SDML)"
also_known_as: ["Spatial Data Modeling Language", "CLRview model"]
kinds: ["3D model or scene"]
extensions: ["sdm", "sdml", "pol", "clr"]
mime_types: ["application/x-sdml"]
platforms: ["IRIX"]
developers: ["Centre for Landscape Research, University of Toronto"]
first_released: "<=1994"
date_basis: "sourced limit: the makers' samples have dates of 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["original software", "date"]
---

# Spatial Data Modelling Language (SDML)

A plain text format for landscapes, buildings and maps in three dimensions. Surfaces can carry pictures and links to web pages, and other surfaces start a link when a visitor walks over them. It belongs to the programs CLRview, CLRMosaic and PolyTRIM of the Centre for Landscape Research (CLR) at the University of Toronto. CLRMosaic was a web browser that also showed such models. Version 1.0 is dated 5 February 1995.

## How to recognise it

Version 1.0 has `/* Version: 1.0` in the first line. Later lines start with words like `vl`, `poly` and `vi`.

## Versions and variants

- **CLR Raw Polygon**, the text files of CLRview and PolyTRIM, with the endings `.pol` and `.clr`. Each surface lists its own corners.
- **Older SDML**: the same with links and views added.
- **Version 1.0**: with layers and a list of points for each. The older readers crashed on it.

## What opens it

| Program | What it does |
|---|---|
| CLRMosaic (IRIX) | showed the models. It is an extended version of [NCSA Mosaic](https://web.archive.org/web/19970727182407/http://www.clr.toronto.edu/CLRMOSAIC/help-manual.html) |
| CLRview (IRIX) | read and wrote raw polygons, and turned DXF, SGO, Architrion and Arc/Info files into them |
| PolyTRIM (IRIX) | version 1.78 and later wrote SDML 1.0 |

No open reader was found.

This comes from the makers' own texts. No program has been run to test it.

## Documentation

- [Spatial Data Modelling Language](https://paulbourke.net/dataformats/sdml/), a copy of the makers' text
- The makers' own pages, copies of 1997 in the web archive: [SDML 1.0](https://web.archive.org/web/19970727184702/http://www.clr.toronto.edu/CLRMOSAIC/SDML.html), [older SDML](https://web.archive.org/web/19970728114749/http://www.clr.toronto.edu/CLRMOSAIC/SDML.old.html), [CLRview 1.5 manual](https://web.archive.org/web/19970728103817/http://www.clr.toronto.edu/CLRVIEW/clrview.50.docs.html) with the raw polygon format in appendix A, [about CLRMosaic](https://web.archive.org/web/19970726191803/http://www.clr.toronto.edu/CLRMOSAIC/help-about.html)

## Samples

Both are from the makers' [list of models](https://web.archive.org/web/19970727184712/http://www.clr.toronto.edu/CLRMOSAIC/models.html). They begin with `/* Version: 1.0`, but give corners as `v x y z` lines after each `poly`, as in the older format:

- [ottawa.sdml](https://web.archive.org/web/19970728212154/http://www.clr.toronto.edu/CLRMOSAIC/ottawa.sdml) (445 kB), 1994
- [NAVcollab.sdml](https://web.archive.org/web/19970727183504/http://www.clr.toronto.edu/CLRMOSAIC/NAVcollab.sdml) (200 kB), December 1994

## Original software

No copy was found. CLRMosaic for Silicon Graphics computers was offered on the server ftp.clr.toronto.edu, which is not in the web archive. CLRview came through a [registration form](https://web.archive.org/web/19970727183226/http://www.clr.toronto.edu/SOFTWARE/reg.add.html). PolyTRIM was [only for the Centre](https://web.archive.org/web/19970726191650/http://www.clr.toronto.edu/SOFTWARE/software.html) and those who worked with it.

## Related formats

- [VRML](../v/vrml.md)

## Technical specification

One command in each line, with the values after it, separated by spaces. A line with `/*` is a comment.

### Older format

| Command | Meaning |
|---|---|
| `col r g b` | colour of the surfaces after it, 0.0 to 1.0 |
| `poly` | starts a surface |
| `v x y z` | a corner of it, at most 256 |
| `url address` | link for the next surface only |
| `defattrib NAME type` | at the start: a further value for each surface, of type `CHAR`, `INT` or `FLOAT` |
| `attrib a b ...` | these values for the next surface. `NA` stands for none |
| `eye x y z x y z` | place of the visitor and the point looked at |

A command starts at the first letter of its line and is written in small letters. SDML also has `display`, `clip`, `speed` and `fov` as below. Raw polygons have views in files of their own: one `eye` line, or for an animation only the six numbers in each line.

### Version 1.0

| Command | Meaning |
|---|---|
| `title` | title of the model |
| `name` | starts a layer |
| `terrain` | this layer is the ground |
| `trigger over` | surfaces of this layer can't be seen; walking over them opens their link |
| `texture 1 address` | put the picture on every surface by itself |
| `texture 2 address` | put it over all surfaces as one sheet, for example an air photo |
| `vl n` | n points follow, one line each with x, y and z |
| `col r g b` | colour, 0.0 to 1.0, with an optional fourth value for the opacity |
| `url address` | link for the surfaces after it |
| `poly`, `line` | what the next `vi` draws: a surface or a line |
| `vi a b c ...` | numbers of the points, from 0 |
| `defattrib`, `attribvalindex`, `aindex` | a table with further values, and the row that belongs to a surface |

Then come the views. The last one is where the visitor starts.

| Command | Meaning |
|---|---|
| `view` | name of a view |
| `eye x y z x y z` | place of the visitor and the point looked at. More than one `eye` makes an animation |
| `clip near`, `clip far` | nearest and farthest distance that is drawn |
| `fov` | angle of view |
| `speed horiz`, `vert`, `rot`, `tilt` | speed of moving and turning |
| `display` | `individual`, `off`, `wire`, `solid` or `outline`, for all layers or a named one |
| `displaymode` | `2D` or `3D`. CLRMosaic knows it from 1.00a7 on |
| `viewer height` | height of the visitor's eye, for example 1.7. From 1.00a10 on |

## Open questions and notes

- This page rests on the makers' texts alone.
- The text counts the points after `vl` in an unclear way ("#verts+1"). In its example the number is 46, 45 points follow, and they are used with the numbers 0 to 44.

## Sources

- Date: [text on the older format](https://web.archive.org/web/19970728114749/http://www.clr.toronto.edu/CLRMOSAIC/SDML.old.html) (sample of 5 July 1994) and the samples
- [Spatial Data Modelling Language](https://paulbourke.net/dataformats/sdml/)
- Centre for Landscape Research: [SDML 1.0](https://web.archive.org/web/19970727184702/http://www.clr.toronto.edu/CLRMOSAIC/SDML.html), [older SDML](https://web.archive.org/web/19970728114749/http://www.clr.toronto.edu/CLRMOSAIC/SDML.old.html), [CLRview 1.5 manual](https://web.archive.org/web/19970728103817/http://www.clr.toronto.edu/CLRVIEW/clrview.50.docs.html), [about CLRMosaic](https://web.archive.org/web/19970726191803/http://www.clr.toronto.edu/CLRMOSAIC/help-about.html), [manual of CLRMosaic](https://web.archive.org/web/19970727182407/http://www.clr.toronto.edu/CLRMOSAIC/help-manual.html), [programs](https://web.archive.org/web/19970726191650/http://www.clr.toronto.edu/SOFTWARE/software.html), [download page](https://web.archive.org/web/19970727183226/http://www.clr.toronto.edu/SOFTWARE/reg.add.html)
