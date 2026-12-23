---
id: apple-preferred
name: "Apple Preferred"
also_known_as: ["APF", "Apple IIGS multi-palette"]
kinds: ["raster"]
extensions: ["apf", "shr", "pnt", "gs", "iigs"]
mime_types: []
platforms: ["Apple IIGS"]
developers: ["Apple"]
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Apple Preferred"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["a2gsPreferred"]
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Apple Preferred

Apple's own picture format for the Apple IIGS computer, made of named blocks. It can hold pictures larger than the screen and leaves room for new kinds of data.

## How to recognise it

The fifth byte is 4, followed by the text `MAIN`, when the picture block comes first. On the Apple IIGS the file type is `PNT` (C0) with extra type 0002.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| With a `MAIN` block | not found | Up to 256 colours | [CiderPress II](https://github.com/fadden/CiderPress2/blob/main/FileConv/Gfx/SuperHiRes-notes.md) |
| With a `MULTIPAL` block as well | not found | 200 sets of colours, one for each line | as above |

## What opens it

| Program | What it does |
|---|---|
| CiderPress II (open source, C#) | reads both kinds |
| RECOIL | reads the `MAIN` block with up to 16 sets of colours, 320 and 640 modes, and the `MULTIPAL` kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Super hi-res notes](https://github.com/fadden/CiderPress2/blob/main/FileConv/Gfx/SuperHiRes-notes.md), which names Apple's File Type Note $C0/0002 as its source

## Samples

- [dexvert samples: a2gsPreferred](https://sembiance.com/fileFormatSamples/image/a2gsPreferred/)

## Original software

None recorded yet.

## Related formats

- [Apple IIGS super hi-res screen dump](../a/apple-iigs-super-hi-res-screen-dump.md): the plain screen it was made for
- [Apple IIGS 3200-colour](../a/apple-iigs-3200-colour.md): the older way to store such pictures

## Technical specification

From CiderPress II's notes. Numbers are little-endian. Every block has its length (4 bytes, counting itself), its name with a length byte in front, and its data. Apple's note names `MAIN`, `PATS`, `SCIB`, `PALETTES`, `MASK` and `MULTIPAL`.

`MAIN` holds a mode, the pixels per row, the number of sets of colours, the sets (16 colours of 2 bytes each), the number of rows, and for each row its packed length and mode. The rows follow, each packed on its own with PackBytes.

## Open questions and notes

- The wiki guessed that the format belongs to the Macintosh. It is for the Apple IIGS.

## Sources

- Date: no source
- [CiderPress II: Super hi-res notes](https://github.com/fadden/CiderPress2/blob/main/FileConv/Gfx/SuperHiRes-notes.md)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeApfShr`
