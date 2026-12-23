---
id: woba
name: "WOBA"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "WOBA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# WOBA

The WOBA format was used inside a [HyperCard stack](https://fileformats.archiveteam.org/wiki/HyperCard_stack) to store black-and-white bitmap images using a form of lossless compression invented by Bill Atkinson. The format has no formal name; the name WOBA was given to the format by the lead developers of Project 11, an attempt at a HyperCard clone, in the early 2000s. The name WOBA stands for "Wrath of Bill Atkinson" and was inspired by the complexity and non-obviousness of the compression algorithm.

The WOBA format was never used outside of HyperCard, so any instances of a WOBA image by itself were most likely extracted from a HyperCard stack as part of a reverse-engineering effort. An extracted WOBA image usually includes the block header from the HyperCard stack format to make it easily identifiable.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| stackimport (open source, C++) | decodes the picture: writes card bitmaps as PBM |
| hypercard4net (open source, C#) | decodes the picture: writes PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: reverse-engineered HyperCard stack format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WOBA), CC0
- <https://github.com/uliwitness/stackimport>
- <https://github.com/giawa/hypercard4net>
- <https://www.kreativekorp.com/swdownload/wildfire/HC%20FILE%20FORMAT%202010.TXT>
