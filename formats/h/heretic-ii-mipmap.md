---
id: heretic-ii-mipmap
name: "Heretic II MipMap (M8 / M32)"
also_known_as: []
kinds: ["texture"]
extensions: ["m8", "m32"]
mime_types: []
platforms: []
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hereticIIMipMap"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Heretic II MipMap (M8 / M32)

No description yet.

## How to recognise it

Names other tools give it: `Heretic II MipMap :m8:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GtkRadiant (C++, open source) | decodes the picture: image plugin for .m8; .m32 was not checked there |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: real sample files; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Heretic_II>

## Samples

- [dexvert samples: hereticIIMipMap](https://sembiance.com/fileFormatSamples/image/hereticIIMipMap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Heretic_II>
- `sources/p3/m8.cpp` (survey file; public link needed)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/HereticM8`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/HereticM8)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 191
