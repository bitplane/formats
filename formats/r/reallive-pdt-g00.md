---
id: reallive-pdt-g00
name: "RealLive PDT / G00"
also_known_as: ["AVG32 PDT"]
kinds: ["raster"]
extensions: ["pdt", "g00"]
mime_types: []
platforms: []
developers: []
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["realLivePDT"]
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# RealLive PDT / G00

Pictures from Japanese story games made with the programs AVG32 and RealLive. PDT belongs to the older AVG32, and G00 to RealLive.

## How to recognise it

| Extension | Signature |
|---|---|
| `.pdt` | `PDT10` or `PDT11`, then three zero bytes |
| `.g00` | none; the first byte is 0, 1 or 2 |

Names other tools give it: `RealLive PDT10 image`, `image:RealLive.PdtFormat`.

## Versions and variants

| Kind | What it is | Source |
|---|---|---|
| `PDT10` | full colour | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pdt.c), [GARbro](https://github.com/morkt/GARbro/blob/master/ArcFormats/RealLive/ImagePDT.cs) |
| `PDT11` | with a palette | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pdt.c), [GARbro](https://github.com/morkt/GARbro/blob/master/ArcFormats/RealLive/ImagePDT.cs) |
| G00, 0 | full colour, 24 bits | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/g00.c) |
| G00, 1 | with a palette | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/g00.c) |
| G00, 2 | several pieces with transparency, put together into one picture | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/g00.c) |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/morkt/GARbro) (C#) | decodes PDT and G00 |
| wuimg | decodes PDT and G00 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

## Samples

- [dexvert samples: realLivePDT](https://sembiance.com/fileFormatSamples/image/realLivePDT/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From wuimg's source. Numbers are little-endian.

- **PDT:** 8 bytes of signature, the size of the file, the width and the height (4 bytes each), and at byte 28 the place of a mask for transparency, if there is one.
- **G00:** the kind (1 byte), and the width and the height (2 bytes each). In kind 2 a list of areas follows. Then come the packed and the full size, and the pixels.

Both are packed with a method like LZSS, which repeats earlier parts.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/lib/g00.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/g00.c)
- [GARbro: `ImagePDT.cs`](https://github.com/morkt/GARbro/blob/master/ArcFormats/RealLive/ImagePDT.cs)
- [GARbro: `ImageG00.cs`](https://github.com/morkt/GARbro/blob/master/ArcFormats/RealLive/ImageG00.cs)
- [wuimg: `src/lib/pdt.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pdt.c)
