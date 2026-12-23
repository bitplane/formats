---
id: ati-tc-3dc-in-dds
name: "ATI TC / 3Dc in DDS"
also_known_as: []
kinds: ["texture"]
extensions: ["dds"]
mime_types: []
platforms: []
developers: []
first_released: "~2004"
date_basis: "unsourced estimate"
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

# ATI TC / 3Dc in DDS

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads |
| Pillow (DdsImagePlugin, ATI1 and ATI2 codes) | decodes the picture: also covered by the DDS row; the first pass had no reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/3Dc>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Pillow's DDS reader lists the ATI1 and ATI2 codes, so this is a compression inside DDS that a library already reads

## Sources

- Date: no source
- <https://raw.githubusercontent.com/python-pillow/Pillow/main/src/PIL/DdsImagePlugin.py>
