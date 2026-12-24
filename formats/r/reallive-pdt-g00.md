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
| `PDT10` | full colour | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pdt.c), [GARbro](https://github.com/morkt/GARbro/blob/b09ee4570ccb1daf6ac56710ee8934dc0b8baeb0/ArcFormats/RealLive/ImagePDT.cs) |
| `PDT11` | with a palette | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pdt.c), [GARbro](https://github.com/morkt/GARbro/blob/b09ee4570ccb1daf6ac56710ee8934dc0b8baeb0/ArcFormats/RealLive/ImagePDT.cs) |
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
- **G00:** the kind (1 byte), and the width and the height (2 bytes each). In kind 2 a list of areas follows first. Then come the packed and the full size, and the pixels.

Both are packed with a method like LZSS, which repeats earlier parts of the output. A byte of flags stands before each 8 items. 1 means a plain item and 0 a copy.

**PDT**: the highest flag comes first. `PDT10` works with whole pixels of 3 bytes (blue, green, red). A copy is a 2-byte number: the lower 4 bits plus 1 are the length, and the upper 12 plus 1 the distance back, both in pixels. The data starts at byte 32.

In `PDT11` byte 32 is the start of 256 colours of 4 bytes (blue, green, red, one unused). Then come 16 distances, 4 bytes each, and the pixels. A copy is one byte: the upper 4 bits plus 2 are the length, and the lower 4 choose one of the distances. The mask of both kinds has one byte for each pixel. There a copy has 2 bytes: the length minus 2, and the distance minus 1.

**G00**: the lowest flag comes first. The packed size counts the 8 bytes of the two sizes too. A copy is a 2-byte number. Its upper 12 bits are the distance, with nothing added. The lower 4 bits are the length: plus 1 in kind 0, plus 2 in the others. In kind 0 both count pixels of 3 bytes (blue, green, red), in the others bytes.

- Kind 1 unpacks to the number of colours (2 bytes), the colours (4 bytes: blue, green, red, opacity) and the pixels.
- Kind 2 has its areas before the sizes: their number (4 bytes), and for each left, top, right, bottom and 8 unused bytes, 4 bytes each. The unpacked data has the same number again, then for each area an offset from its own start and a size. At that place is a header of 116 bytes, with the number of blocks at 2 (2 bytes). A block has 92 bytes in front: x and y inside the area at 0 and 2, width and height at 6 and 8 (2 bytes each). Its pixels have 4 bytes: blue, green, red, opacity.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/lib/g00.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/g00.c)
- [GARbro: `ImagePDT.cs`](https://github.com/morkt/GARbro/blob/b09ee4570ccb1daf6ac56710ee8934dc0b8baeb0/ArcFormats/RealLive/ImagePDT.cs)
- [GARbro: `ImageG00.cs`](https://github.com/morkt/GARbro/blob/b09ee4570ccb1daf6ac56710ee8934dc0b8baeb0/ArcFormats/RealLive/ImageG00.cs)
- [wuimg: `src/lib/pdt.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pdt.c)
