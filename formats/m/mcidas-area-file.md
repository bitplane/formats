---
id: mcidas-area-file
name: "McIDAS area file"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["area"]
mime_types: []
platforms: []
developers: []
first_released: "~1973"
date_basis: "estimate, with a sourced limit of >=1972"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# McIDAS area file

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/McIDAS>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Pillow reads one band of 8, 16 or 32 bits
- other widths raise an error

## Sources

- Date: <https://en.wikipedia.org/wiki/McIDAS>
- [pillow: `src/PIL/McIdasImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/McIdasImagePlugin.py)
