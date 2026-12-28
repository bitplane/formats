---
id: graphon-compressed-raster
name: "GraphOn compressed raster"
also_known_as: []
kinds: ["raster"]
extensions: ["go"]
mime_types: []
platforms: []
developers: ["GraphOn"]
first_released: "<=1989"
date_basis: "estimate, with a sourced limit of <=1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# GraphOn compressed raster

Commands that draw a black-and-white picture on a text terminal by GraphOn. It is what a program sends to the terminal, not a file format made for keeping pictures.

## How to recognise it

No signature was found in the documentation.

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Netpbm `pbmtogo` | only writes |

## Documentation

- [Netpbm: pbmtogo](https://netpbm.sourceforge.net/doc/pbmtogo.html)
- [GraphOn 14 User's Guide](https://archive.org/details/bitsavers_graphon901sGuide1990_4781046), 1990: says that programs send compressed pictures to the terminal, and has the control codes in an appendix. Only parts of it were read

## Samples

None recorded yet.

## Original software

- [Netpbm](https://netpbm.sourceforge.net/doc/pbmtogo.html), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

From Netpbm's source: a few commands that begin with the escape character set up the terminal. The picture, at most 1,056 pixels wide, follows line by line. Only the bytes that differ from the line above are sent, packed in runs.

## Open questions and notes

- writer source (netpbm pbmtogo.c) shows the layout

## Sources

- Date: no source
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [Netpbm: pbmtogo](https://netpbm.sourceforge.net/doc/pbmtogo.html) and its [source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtogo.c)
- [GraphOn 14 User's Guide](https://archive.org/details/bitsavers_graphon901sGuide1990_4781046)
