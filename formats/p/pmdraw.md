---
id: pmdraw
name: "PmDraw (OS/2)"
also_known_as: []
kinds: ["vector"]
extensions: ["md", "pmd"]
mime_types: []
platforms: ["OS/2"]
developers: []
first_released: "1992"
date_basis: "estimate, the oldest date stamp the AI-written notes report in a file"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pmDraw"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "developer"]
---

# PmDraw (OS/2)

The drawing format of PmDraw, a shareware program for OS/2. A file holds one or more pages of shapes, often clip art.

## How to recognise it

Begins `ACW RFW` and a zero byte (TrID, from 73 files).

## Versions and variants

| Version | Years of the files |
|---|---|
| 23 | 1992 |
| 25 | 1993 |
| 26 | 1993-1994 |

From the AI-written notes listed below.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: versions 23, 25 and 26; a few unknown fields; no accuracy figure and no word on how the layout was found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dexvert: `pmDraw.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/pmDraw/pmDraw.txt): AI-written notes on the layout

## Samples

- [dexvert samples: pmDraw](https://sembiance.com/fileFormatSamples/image/pmDraw/)

## Original software

- PmDraw; OS/2; shareware
- The program and its help file are on the OS2PRO194 disc

## Related formats

None known.

## Technical specification

According to the AI-written notes, the only layout found: low byte first. The header holds the version, a date, and the number of fonts and pages. Next come the offsets of the pages and a list of font names. Newer versions add a palette and paths.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 948](https://github.com/Hawkynt/PNGCrushCS/issues/948)

## Sources

- Date: [dexvert: `pmDraw.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/pmDraw/pmDraw.txt)
- [dexvert: `bin/vibe2svg/pmDraw/pmDraw.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/pmDraw/pmDraw.txt)
- <https://discmaster.textfiles.com/view/15463/OS2PRO194.ISO/os2/wps/graphic/pmdraw/pmdraw.hlp>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PMDraw drawing/presentation)
