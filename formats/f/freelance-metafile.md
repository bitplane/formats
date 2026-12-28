---
id: freelance-metafile
name: "Freelance metafile"
also_known_as: ["Freelance CGM"]
kinds: ["vector"]
extensions: ["gmf"]
mime_types: []
platforms: ["DOS"]
developers: ["Lotus Development"]
first_released: "~1990"
date_basis: "sourced limit: the date of the maker's description, which covers earlier versions"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Freelance metafile

A drawing saved by Freelance Plus, a DOS program for business charts, so that other programs can read it. It is a [CGM](../c/cgm.md) file that uses only some of the standard's elements.

## How to recognise it

It begins like any binary CGM file. The description inside the file says which version of Freelance wrote it. TrID, from 3 files of the first version, looks for `00` at offset 0, `:` at offset 4 and the text `Freelance Metafile Version 1`.

## Versions and variants

| Text in the file | Written by |
|---|---|
| `Freelance Metafile Version 1` | Freelance Plus 2.0 and 2.01 |
| `Freelance Metafile Version 2` | 3.0 |
| `Freelance Metafile Version 2.1` | 3.01 |

## What opens it

| Program | What it does |
|---|---|
| Freelance Plus | the original; reads and writes the format |
| CGM readers | should open it; not tested. See the [CGM](../c/cgm.md) page |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lotus's own description](https://public.dhe.ibm.com/software/lotus/desktop/Freelance/dos/3.x/misc/) (`3xmeta.zip`), "Freelance Plus Computer Graphics Metafile Guide for Developers and Users", draft of 3 March 1990. With it is the C source of a reader.

## Samples

None found yet.

## Original software

- [Freelance Plus 3.0](https://archive.org/details/lotus-freelance-plus-3.0-1989) (1989) for DOS, nine disks. It was not opened for this page

## Related formats

- [CGM](../c/cgm.md)
- [Lotus Freelance Graphics drawing](../l/lotus-freelance-graphics-drawing.md)

## Technical specification

From Lotus's description of versions 3.0 and 3.01. The files follow the CGM standard of 1986 (ANSI X3.122).

- Coordinates are whole numbers of 16 bits.
- Freelance writes lines, markers, text, polygons, rectangles, circles, ellipses and arcs. Curves become many short lines.
- It doesn't write bitmaps (cell arrays), sets of polygons or clipping rectangles, and it ignores bitmaps when it reads.
- It uses private numbers for things that CGM lacks: line style −1 for dashes, markers −1 and −6 to −9, and hatch patterns −10 to −15 for shades of grey.
- The program keeps some facts in "application data" elements. Number 19522 is about the character set of the text (LMBCS). 16975 and 17743 mark the beginning and end of a closed object, and are only read.

## Open questions and notes

None recorded yet.

## Sources

- Date, the date of the description: <https://public.dhe.ibm.com/software/lotus/desktop/Freelance/dos/3.x/misc/>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Freelance Metafile (v1))
