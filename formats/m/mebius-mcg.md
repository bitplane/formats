---
id: mebius-mcg
name: "Mebius MCG picture"
also_known_as: []
kinds: ["raster"]
extensions: ["mcg", "msk"]
mime_types: []
platforms: ["Windows"]
developers: ["Mebius"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the game named in the source of GARbro"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Mebius MCG picture

The picture format of the Japanese visual novel maker Mebius. Other makers use the same three letters for other formats.

## How to recognise it

The file starts with `MCG`, followed by a byte from 0 to 7. F&C's MCG files have a space or digits there; see [F&C MCG picture](../f/f-and-c-mcg.md).

## Versions and variants

| Fourth byte | Contents |
|---|---|
| 0 | 24 bits, plain, one colour after the other |
| 1 | 32 bits, plain |
| 2 | 24 bits, packed, one colour after the other |
| 3 | 32 bits, packed, one colour after the other |
| 4 | 8-bit grey, plain |
| 5 | 8-bit grey, packed |
| 6, 7 | no pixels: a black picture |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Mebius/ImageMCG.cs)
- [arc_unpacker, `mcg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/mebius/mcg_image_decoder.cc)

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The web archive's list for mebius-soft.com, the likely address of the maker, has no program.

## Related formats

- [F&C MCG picture](../f/f-and-c-mcg.md): another format with the same letters

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 3 | `MCG` |
| 0x03 | 1 | kind |
| 0x04 | 4 | width and height of the whole picture (2 each) |
| 0x08 | 4 | x and y of the stored part (2 each) |
| 0x0C | 4 | width and height of the stored part (2 each) |
| 0x10 | | pixels |

The kinds 0, 2 and 3 hold all blue values first, then all green ones, all red ones and, in kind 3, all alpha values. The kinds 1 and 3 have four bytes per pixel: blue, green, red, alpha. The bottom row comes first.

**Packing** (kinds 2, 3 and 5). The first byte of the data is a marker. Wherever it stands later, a count and a value follow, and the value is repeated so many times. All other bytes are plain values.

## Open questions and notes

- **Kind 1:** GARbro doesn't use the fourth byte as alpha; arc_unpacker does.
- **Runs across colours:** GARbro starts each colour with a new code; arc_unpacker lets a run go on into the next one. They give the same result if the runs end with the colour.

## Sources

- Date: [GARbro, `ImageMCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Mebius/ImageMCG.cs) names the game Oyatsu no Jikan with the date 041224, which is 24 December 2004
- [GARbro, `ImageMCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Mebius/ImageMCG.cs)
- [arc_unpacker, `mcg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/mebius/mcg_image_decoder.cc)
