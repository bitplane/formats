---
id: malie-gf-bitmap
name: "Malie GF bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["mgf"]
mime_types: []
platforms: []
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["malieGFBitmap"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Malie GF bitmap

A PNG picture with its first bytes changed, used by games made with the Malie engine.

## How to recognise it

Begins with `MalieGF` and a zero. The extension is `.mgf`.

Names other tools give it: `MalieGF bitmap`, `image:Malie.MgfFormat`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/morkt/GARbro) | reads and writes |
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [GARbro's source](https://github.com/morkt/GARbro/blob/master/ArcFormats/Malie/ImageMGF.cs) is the only description.

## Samples

- [dexvert samples: malieGFBitmap](https://sembiance.com/fileFormatSamples/image/malieGFBitmap/)

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): what it is underneath

## Technical specification

A PNG file whose first eight bytes are replaced by `MalieGF` and a zero. Put the PNG signature (`89 50 4E 47 0D 0A 1A 0A`) back and any PNG reader can open it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `src/format/image/malieGFBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/malieGFBitmap.js)
- [GARbro: `ImageMGF.cs`](https://github.com/morkt/GARbro/blob/master/ArcFormats/Malie/ImageMGF.cs)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
