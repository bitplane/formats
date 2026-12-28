---
id: triangle-iaf
name: "Triangle IAF picture"
also_known_as: []
kinds: ["raster"]
extensions: ["iaf"]
mime_types: []
platforms: ["Windows"]
developers: ["Triangle"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Triangle IAF picture

A Windows bitmap in a small packed wrapper, with a position on the screen, from visual novels of the Japanese maker Triangle.

## How to recognise it

There is no signature. The packed length at the start has to fit the length of the file, see the layouts below, and the unpacked data start with `BM` or `CM`.

## Versions and variants

| Packed length at | Data from | Behind the data |
|---|---|---|
| 1 | 5 | 20 bytes: x, y, two numbers not known, unpacked length |
| 1 | 5 | 12 bytes: x, y, unpacked length |
| 0 | 4 | 12 bytes: x, y, unpacked length |
| none | 12 | nothing; x, y and the unpacked length are at the start |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all four layouts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIAF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Triangle/ImageIAF.cs)

## Samples

None recorded yet.

## Original software

Two games of the maker. The lists of their files don't show this format, so other games of the maker may have it.

- [Yume Tenshi](https://archive.org/details/yume-tenshi), 1999, Windows, for adults. Changed copy: patched for newer Windows and made to run without installing; no unchanged copy was found
- [Yume Tenshi Returns](https://archive.org/details/yume-tenshi-returns), 2000, Windows, for adults. Changed copy: patched in the same way; no unchanged copy was found

## Related formats

- [BMP](../b/bmp.md): what is inside
- [Triangle TRI packed bitmap](../t/triangle-tri.md): another packed bitmap of this maker

## Technical specification

All numbers have 4 bytes, the low byte first. The upper 2 bits of the unpacked length give the packing: 0 LZSS, 1 plain, 2 runs.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Runs.** A 0 is followed by a count and that many plain bytes. Any other byte is a count, and the next byte is written that often. If the data start with 42 01 4D 01, there are only pairs, with the value first and the count second.

The result is a BMP. When it starts with `CM` and has more than 8 bits per pixel, the pixels are stored as planes, one per byte of a pixel: blue, green, red and so on.

A second BMP with 8 bits per pixel can follow the first. When it has the same size and the first has 24 bits or more, it is the transparency. The value is the mean of the three palette colours, or the pixel itself without a palette, and it is stored inverted: 255 is clear.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageIAF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Triangle/ImageIAF.cs)
