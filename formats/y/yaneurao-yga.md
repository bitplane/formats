---
id: yaneurao-yga
name: "Yaneurao YGA"
also_known_as: []
kinds: ["raster"]
extensions: ["yga", "epf"]
mime_types: []
platforms: []
developers: []
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["yaneuraoImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Yaneurao YGA

A picture with transparency from Japanese games. GARbro, which reads it, files it under the name Yaneurao.

## How to recognise it

The text `yga` or `epf` and a zero byte at the start.

Names other tools give it: `image:Yaneurao.YgaFormat`.

## Versions and variants

Files are packed or not packed; a number at 12 says which.

## What opens it

| Program | What it does |
|---|---|
| GARbro | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro: `ImageYGA.cs`](https://github.com/morkt/GARbro/blob/master/Legacy/Yaneurao/ImageYGA.cs)

## Samples

- [dexvert samples: yaneuraoImage](https://sembiance.com/fileFormatSamples/image/yaneuraoImage/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The header has 24 bytes: the signature, the width, the height, the packing (0 or 1) and the size of the unpacked pixels. Each pixel has four bytes: blue, green, red and transparency. The packing is LZSS.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro: `ImageYGA.cs`](https://github.com/morkt/GARbro/blob/master/Legacy/Yaneurao/ImageYGA.cs)
