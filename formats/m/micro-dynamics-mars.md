---
id: micro-dynamics-mars
name: "Micro Dynamics MARS"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["pbt"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "original software", "documentation"]
---

# Micro Dynamics MARS

A scanned black-and-white page from MARS, a Macintosh program for keeping documents on optical discs. PNGCrushCS is the only source found that says what the program was.

## How to recognise it

Begins with `02 00` and `PBIT`, according to PNGCrushCS. The extension is `.pbt`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MicroDynamicsMars) (C#) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

This is known only from PNGCrushCS, whose author worked it out by testing files with XnView. It has not been compared with a real file.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | signature |
| 6 | 4 | dots per inch |
| 12 | 4 | height |
| 16 | 4 | width |
| 512 | | the page, packed as CCITT Group 4 fax |

Numbers are big-endian.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/MicroDynamicsMars`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MicroDynamicsMars)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 273
