---
id: abel-cbf
name: "Abel CBF"
also_known_as: ["CBF0", "CBF1", "CBF2", "CBF3", "ALP1 mask"]
kinds: ["raster"]
extensions: ["cbf", "alp"]
mime_types: []
platforms: ["Windows"]
developers: ["Abel"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Abel CBF

Pictures with 24 bits a pixel from visual novels by the Japanese maker Abel. There are four ways to pack them. The transparency lies in a second file with the same name and the ending `.alp`.

## How to recognise it

The first four bytes are `CBF0`, `CBF1`, `CBF2` or `CBF3`. The mask file starts with `ALP1`.

## Versions and variants

| Signature | Packing |
|---|---|
| `CBF0` | none |
| `CBF1` | LZSS, differences between pixels, blocks of 8 x 8 in zigzag order |
| `CBF2` | runs of pixels |
| `CBF3` | runs of pixels, then LZSS |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture, with its mask if the `.alp` file is there |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCBF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Abel/ImageCBF.cs): header, the four ways of packing and the mask. A search of public code found only ports of this reader; arc_unpacker has none.

## Samples

None recorded yet.

## Original software

- [Fukakutei Sekai no Tantei Shinshi, Hardcore edition](https://archive.org/details/fukakutei-sekai-no-tantei-shinshi-hardcore), Abel, 2001, for Windows. Changed copy: by its description it is patched by AyuanX to run without installing; no unchanged copy was found. Whether it holds CBF pictures was not checked

It was not opened for this page.

## Related formats

- [ADVEngine GPS](advengine-gps.md): from the same folder of GARbro; packs a bitmap with the same kind of runs

## Technical specification

Numbers are little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `CBF` and the digit of the packing |
| 4 | width |
| 8 | height |
| 12 | bits a pixel |
| 16 | 1; other values are refused |
| 20 | not known |
| 24 | pixels; in `CBF3` there are 4 more bytes of unknown meaning first |

Pixels are blue, green, red, with the top row first and no padding.

- **CBF0:** the pixels as they are.
- **CBF2:** three bytes of a pixel, then a byte that says how often the pixel stands there in all. 0 is read like 1.
- **CBF3:** the same as `CBF2`, packed again with LZSS.
- **CBF1:** LZSS over everything. Then each byte from the fourth on is added to the byte three places before it. The result is a row of blocks of 8 x 8 pixels, from left to right and from top to bottom. Inside a block the pixels follow the zigzag order known from JPEG.

LZSS here has a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Mask:** `ALP1`, 4 bytes skipped, the size of the unpacked mask at offset 8, 4 bytes skipped, then pairs of bytes from offset 16: a value and how often it is repeated. One byte of the result belongs to one pixel, and 255 is solid.

## Open questions and notes

- Whether the sides of a `CBF1` picture must be a multiple of 8 isn't said. The reader takes only whole blocks.

## Sources

- Date: no source
- [GARbro, `ImageCBF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Abel/ImageCBF.cs)
