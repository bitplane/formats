---
id: procreate
name: "Procreate"
also_known_as: []
kinds: ["raster"]
extensions: ["procreate"]
mime_types: []
platforms: ["iPadOS", "iOS"]
developers: ["Savage Interactive"]
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "versions"]
---

# Procreate

The document format of Procreate, a painting app for the iPad by Savage Interactive. It keeps the layers, and can hold a video of the picture being made.

## How to recognise it

A ZIP file, beginning `PK`. It contains `Document.archive` and `QuickLook/Thumbnail.png` (TrID, from 14 files).

## Versions and variants

The app has had many versions since 2011. No list of changes to the format was found.

## What opens it

| Program | What it does |
|---|---|
| Silicate (open source, Rust) | reads and combines the layers; saves the result as an ordinary picture; Saturation and Hue blending differ slightly from Procreate |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None from the maker. [Silicate](https://github.com/Axaril/silicate) is open source.

## Samples

- `reference.procreate`, in the [Silicate repository](https://github.com/Axaril/silicate)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A ZIP file. `Document.archive` describes the document. Each layer has a folder with its picture cut into tiles; TrID lists tiles in LZ4 form. `QuickLook/Thumbnail.png` is a small preview, and video parts are in a `segments` folder.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Procreate](https://en.wikipedia.org/wiki/Procreate_%28software%29)
- <https://github.com/Axaril/silicate>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Procreate document; Procreate Layer tile data)
