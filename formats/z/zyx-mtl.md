---
id: zyx-mtl
name: "ZyX MTL picture"
also_known_as: ["METAL"]
kinds: ["raster"]
extensions: ["mtl"]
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

# ZyX MTL picture

A packed picture from visual novels of the Japanese maker ZyX. Parts of it can be left empty.

## How to recognise it

The file starts with `METAL`, and the 4-byte number at 0x10 is 0x28.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMTL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Zyx/ImageMTL.cs)

## Samples

None recorded yet.

## Original software

- [Ikazuchi no Senshi Raidy](https://archive.org/details/zyx-ikazuchi-no-senshi-raidy), ZyX, 1996, Windows, for adults. Changed copy: patched for newer Windows in 2023; no unchanged copy was found
- [Ikazuchi no Senshi Raidy 2](https://archive.org/details/zyx-ikazuchi-no-senshi-raidy-2), ZyX, Windows, for adults. Changed copy: made to run on newer Windows; no unchanged copy was found

Not checked that they have this format.

## Related formats

- [ZyX SPL tiled picture](../z/zyx-spl.md) and [ZyX XMG picture](../z/zyx-xmg.md): other pictures of this maker

## Technical specification

Numbers have 4 bytes, the low byte first. The width is at 0x20 and the height at 0x24. At 0x28 there is the length of a name, then the name, the number 12, the number of frames and 24 bytes for each frame, whose meaning isn't known. The packed pixels follow.

A pixel is stored as blue, green, red and takes 4 bytes in the unpacked picture. The top row comes first. A code byte c starts each item:

| c | Meaning |
|---|---|
| 00–7F | c + 1 plain pixels |
| 80–BF | skip c − 0x80 + 1 pixels, which stay 0 |
| C0–DF | one pixel, written c − 0xC0 + 2 times |
| E0–EF | one pixel copied; the low 2 bits say from where: 0 left, 1 above, 2 above to the left, 3 above to the right |
| F0–FF | a copy: the distance in pixels less 1, in two bytes if bit 0 is set, else in one; then, if bit 3 is set, the count less 1, in two bytes if bit 1 is set, else in one; without bit 3 the count is 1 |

## Open questions and notes

- The skipped pixels may have been meant as clear. GARbro shows them black.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageMTL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Zyx/ImageMTL.cs)
