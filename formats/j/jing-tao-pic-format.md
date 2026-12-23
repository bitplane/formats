---
id: jing-tao-pic-format
name: "Jing Tao pic format"
also_known_as: []
kinds: ["raster"]
extensions: ["ssl"]
mime_types: []
platforms: []
developers: []
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jingTaoPicFormatBitmap"]
opened_by: "open tool"
status: researched
needs: ["date", "specification", "documentation"]
---

# Jing Tao pic format

Picture files with the extension `.ssl` that dexvert found and called "Jing Tao pic format". Who made them, and what for, is not known. Each is a [JPEG](../j/jpeg.md) with its first bytes missing.

## How to recognise it

Names other tools give it: `Jing Tao pic format bitmap`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| dexvert's jingTaoPic2jpg | makes an ordinary JPEG by putting 16 missing bytes back at the front |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: jingTaoPicFormatBitmap](https://sembiance.com/fileFormatSamples/image/jingTaoPicFormatBitmap/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the picture itself

## Technical specification

The file is a JFIF file without its first 16 bytes. dexvert puts back `FF D8 FF E0 00 10`, `JFIF`, `00 01 11 00 00 01` and leaves the rest alone. Whether anything else is changed is not recorded.

## Open questions and notes

- One web search for the name and extension found nothing beyond dexvert.

## Sources

- Date: no source
- [dexvert: `bin/jingTaoPic2jpg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/jingTaoPic2jpg.js)
