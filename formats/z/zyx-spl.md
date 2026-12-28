---
id: zyx-spl
name: "ZyX SPL tiled picture"
also_known_as: []
kinds: ["raster"]
extensions: ["spl"]
mime_types: []
platforms: ["Windows"]
developers: ["ZyX"]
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

# ZyX SPL tiled picture

A packed 24-bit picture with a list of rectangles, from visual novels of the Japanese maker ZyX.

## How to recognise it

There is no signature. The rectangles at the start have to lie inside the picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture and ignores the rectangles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSPL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Zyx/ImageSPL.cs)

## Samples

None recorded yet.

## Original software

- [Ikazuchi no Senshi Raidy](https://archive.org/details/zyx-ikazuchi-no-senshi-raidy), ZyX, 1996, Windows, for adults. Changed copy: patched for newer Windows in 2023; no unchanged copy was found
- [Ikazuchi no Senshi Raidy 2](https://archive.org/details/zyx-ikazuchi-no-senshi-raidy-2), ZyX, Windows, for adults. Changed copy: made to run on newer Windows; no unchanged copy was found

Not checked that they have this format.

## Related formats

- [ZyX MTL picture](../z/zyx-mtl.md) and [ZyX XMG picture](../z/zyx-xmg.md): other pictures of this maker

## Technical specification

The file starts with the number of rectangles, from 0 to 256. Each has left, top, right and bottom. Then come the width and the height, and the packed pixels. All of these are 2-byte numbers, the low byte first.

The pixels are blue, green, red, with the top row first and no filling. A code byte starts each item:

| Code | Meaning |
|---|---|
| 0, n | the last pixel n more times |
| 1, n, d | n pixels copied from d pixels back |
| 2, n, d | the same, with d in two bytes |
| 3, d | one pixel copied from d pixels back |
| 4, d | the same, with d in two bytes |
| 5 to 255 | that many less 4 plain pixels follow |

A distance of 1 is the pixel just before.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageSPL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Zyx/ImageSPL.cs)
