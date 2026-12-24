---
id: ttddd
name: "TTDDD (Textual Three-Dimensional Data Description)"
also_known_as: ["Text TDDD", "TTDDD"]
kinds: ["3D model or scene"]
extensions: ["ttd", "ttddd"]
mime_types: []
platforms: ["Amiga", "Unix", "DOS"]
developers: ["Glenn M. Lewis"]
first_released: "1991"
date_basis: "sourced limit: the year given by the Just Solve wiki"
registry_ids:
  just_solve: "TTDDD"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software"]
---

# TTDDD (Textual Three-Dimensional Data Description)

TTDDD is [TDDD](../t/turbo-silver-tddd.md), the object format of Turbo Silver and Imagine, written as text that people can read and change. Glenn M. Lewis made it for his shareware package T3DLIB and the conversion tools before it.

## How to recognise it

There is no mark. A file is text with lines such as `INFO Begin`, `OBJ Begin`, `DESC Begin`, `End DESC` and `TOBJ`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ReadTDDD and WriteTDDD | by Glenn M. Lewis; turn TDDD into TTDDD and back |
| T3DLIB | the same author's later library and tools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Encyclopedia of Graphics File Formats: TTDDD](https://www.fileformat.info/format/ttddd/egff.htm)
- [Just Solve the File Format Problem: TTDDD](http://fileformats.archiveteam.org/wiki/TTDDD)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TDDD (Turbo Silver and Imagine objects)](../t/turbo-silver-tddd.md): the binary form

## Technical specification

Each line has a keyword, usually the 4-letter name of the TDDD block, then perhaps the name of a value, then the values. Upper and lower case are the same. Comments stand between `/*` and `*/` or follow a `%`. Brackets and quotes may be left out.

```
INFO Begin
   ...
End INFO
OBJ Begin
   DESC Begin
      NAME ...
      ...
   End DESC
   TOBJ
End OBJ
```

The order is free, except in lists. A list starts with its count, for example `PNTS PCount 3`, `EDGE ECount 3` or `FACE TCount 1`. Then comes a line for each item: `PNTS Point[0] 12 27 52`, `EDGE Edge[0] 0 1`, `FACE Connect[0] 0 1 2`. Colours are red, green, blue. Values that are left out get a default.

Two things differ from the binary file: fractions are written as normal decimal numbers, and the index of refraction in `MTTR` is given as its real value, from 1.00 to 3.55.

## Open questions and notes

- As in TDDD, a face names three edges, not three points. Items are counted from 0.

## Sources

- [Encyclopedia of Graphics File Formats: TTDDD](https://www.fileformat.info/format/ttddd/egff.htm)
- [Just Solve the File Format Problem: TTDDD](http://fileformats.archiveteam.org/wiki/TTDDD)
