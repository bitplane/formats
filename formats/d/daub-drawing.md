---
id: daub-drawing
name: "DAUB drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dob"]
mime_types: []
platforms: ["Windows"]
developers: ["Tim Parish"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["daubDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# DAUB drawing

The drawing file of DAUB, a Windows 3.x shareware program by Tim Parish for calligraphy and brush-like drawing. It is a vector format: strokes keep their path and attributes and can be changed after drawing.

## How to recognise it

TrID's definition for DAUB 2.x, made from 3 files, looks for the text `DDBB2` at the start.

Names other tools give it: `DAUB drawing`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| DAUB 1.24 | 1993 | not found | [archive.org](https://archive.org/details/DAUB124_ZIP) |
| DAUB 1.5 | 1994 | not found | [archive.org](https://archive.org/details/DAUB15_ZIP) |
| DAUB 2.x | not found | file starts with `DDBB2` | TrID |

Whether version 1 files start differently was not found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: daubDrawing](https://sembiance.com/fileFormatSamples/image/daubDrawing/)
- 1 on DiscMaster

## Original software

- DAUB 1.24 (1993); Windows 16-bit; shareware; can export EPS: [archive.org](https://archive.org/details/DAUB124_ZIP)
- DAUB 1.5 (1994); Windows 16-bit; shareware: [archive.org](https://archive.org/details/DAUB15_ZIP)
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

An earlier version of this page called the format raster; both archive.org descriptions of the program say it is vector based.

## Sources

- Date: <https://archive.org/details/DAUB124_ZIP>
- [dexvert: `src/format/image/daubDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/daubDrawing.js)
- <https://archive.org/details/DAUB15_ZIP>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DAUB drawing (v2.x))
