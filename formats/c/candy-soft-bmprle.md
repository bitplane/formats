---
id: candy-soft-bmprle
name: "Candy Soft BMPRLE picture"
also_known_as: ["BMP24RLE", "BMP16RLE", "BMP08RLE"]
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Candy Soft", "Interheart"]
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

# Candy Soft BMPRLE picture

A run-length packed [BMP](../b/bmp.md) picture from games of the Japanese makers Interheart and Candy Soft.

## How to recognise it

The file starts with `BMP24RLE`, `BMP16RLE` or `BMP08RLE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows `BMP24RLE` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Interheart/ImageBMP.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and for games that GARbro's list names, without a result. The [site of the maker](https://web.archive.org/web/20081218095115/http://www.candysoft.jp/ohp/main.htm), saved in 2008, has pages on its games and downloads; the first page of the downloads is not in the web archive.

## Related formats

- [BMP](../b/bmp.md): what is packed
- [Candy Soft EPF picture](../c/candy-soft-epf.md), [Interheart KG picture](../i/interheart-kg.md): other pictures of the makers

## Technical specification

After the eight letters come the headers of a BMP file, not packed. They are the bytes that the unpacked file starts with, up to the place where its pixels begin. That place is given in the headers as usual, and so is the size of the whole unpacked file.

Then come the packed pixels. In `BMP24RLE` a pixel has three bytes: red, green, blue. In the unpacked file they are blue, green, red. When two pixels in a row are the same, a count in two bytes follows, low byte first, and the pixel is repeated that many more times. After a run the comparison starts anew with the next pixel.

## Open questions and notes

- `BMP08RLE` and `BMP16RLE` use the same method with smaller pixels, says a remark in GARbro, but it doesn't read them.

## Sources

- Date: no source
- [GARbro, `ImageBMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Interheart/ImageBMP.cs)
