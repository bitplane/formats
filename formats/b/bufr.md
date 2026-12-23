---
id: bufr
name: "BUFR"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["bufr"]
mime_types: []
platforms: []
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# BUFR

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | identifies only |
| ecCodes (ECMWF, open source) | separate converter: decodes the messages to values; drawing them is up to the user |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/BUFR>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- counted as read by Pillow, which only names the file

## Sources

- Date: <https://en.wikipedia.org/wiki/BUFR>
- <https://www.ecmwf.int/node/29697>
- [pillow: `src/PIL/BufrStubImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/BufrStubImagePlugin.py)
