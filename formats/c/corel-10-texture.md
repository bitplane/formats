---
id: corel-10-texture
name: "Corel 10 texture"
also_known_as: []
kinds: ["raster"]
extensions: ["tex"]
mime_types: []
platforms: []
developers: ["Corel"]
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["corel10Texture"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Corel 10 texture

Patterns for filling shapes in Corel's programs. TrID calls them procedural textures, which are pictures that a program works out from a set of rules.

## How to recognise it

The files start with `TDIPLOOM` and a zero byte.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| foremost (file carver) | unpacks the pictures inside |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: corel10Texture](https://sembiance.com/fileFormatSamples/image/corel10Texture/)

## Original software

None recorded yet.

## Related formats

- [CorelDRAW](../c/coreldraw.md): from the same maker

## Technical specification

Not written yet.

## Open questions and notes

- foremost only searches for ordinary pictures inside the file. No description of the rules was found.

## Sources

- Date: no source
- [dexvert: `src/format/image/corel10Texture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corel10Texture.js)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
