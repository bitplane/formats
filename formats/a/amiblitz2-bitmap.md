---
id: amiblitz2-bitmap
name: "AmiBlitz2 bitmap"
also_known_as: ["AB2I"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ab2i"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["unsupported"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# AmiBlitz2 bitmap

A picture format of AmiBlitz, a BASIC compiler for the Amiga. Programs written with it can store pictures and animations this way, along with their transparent colour.

## How to recognise it

The first four bytes are `AB2I`. The newer format begins `AB3I`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| AB2I | not found | The older format | [AmiBlitz documentation](https://github.com/AmiBlitz/AmiBlitz3/blob/master/Docs/Includes/image.include.guide) |
| AB3I | not found | Better and faster compression, using zlib; one file can hold many pictures | as above |

## What opens it

| Program | What it does |
|---|---|
| AmiBlitz3 (open source, Amiga) | its picture library loads and saves both |

No reader for other computers was found.

## Documentation

- [AmiBlitz: guide to `image.include`](https://github.com/AmiBlitz/AmiBlitz3/blob/master/Docs/Includes/image.include.guide): what the formats can hold, not their layout

## Samples

- [`ball.ab3i`](https://github.com/AmiBlitz/AmiBlitz3/blob/master/Sourcecodes/Data/ball.ab3i), a sample of the newer format

## Original software

- [AmiBlitz3](https://github.com/AmiBlitz/AmiBlitz3); Amiga; full program, open source; its picture library writes AB2I and the newer AB3I

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The saving code is part of the open-source package, so the layout could be read from it. That was not done here.

## Sources

- Date: no source
- <https://github.com/AmiBlitz/AmiBlitz3>
- [AmiBlitz: guide to `image.include`](https://github.com/AmiBlitz/AmiBlitz3/blob/master/Docs/Includes/image.include.guide)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AmiBlitz2 Image bitmap`, from 2 files
