---
id: zyx-xmg
name: "ZyX XMG picture"
also_known_as: []
kinds: ["raster"]
extensions: ["xmg"]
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

# ZyX XMG picture

A packed 8-bit picture with 256 colours, from visual novels of the Japanese maker ZyX. The header and the palette are scrambled.

## How to recognise it

There is no signature, so the ending `.xmg` is the best sign. After unscrambling, bytes 2 and 3 are 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageXMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Zyx/ImageXMG.cs)

## Samples

None recorded yet.

## Original software

- [Ikazuchi no Senshi Raidy](https://archive.org/details/zyx-ikazuchi-no-senshi-raidy), ZyX, 1996, Windows, for adults. Changed copy: patched for newer Windows in 2023; no unchanged copy was found
- [Ikazuchi no Senshi Raidy 2](https://archive.org/details/zyx-ikazuchi-no-senshi-raidy-2), ZyX, Windows, for adults. Changed copy: made to run on newer Windows; no unchanged copy was found

Both have one large file named `XMG`. Not checked that its pictures have this format.

## Related formats

- [ZyX MTL picture](../z/zyx-mtl.md) and [ZyX SPL tiled picture](../z/zyx-spl.md): other pictures of this maker

## Technical specification

The first 780 bytes are the header (12) and the palette (768), and both are scrambled. To read byte number i, subtract 7 × i from it and XOR the result with 0xF3, all in 8 bits.

In the header, the width is at 4 and the height at 6, with 2 bytes each, the low byte first. The meaning of bytes 0, 1 and 8 to 11 isn't known. The palette has 3 bytes per colour in the order blue, red, green.

The pixels start at 0x30C and aren't scrambled. The top row comes first, and no item goes past the end of a row. A code byte c starts each item:

| c | Meaning |
|---|---|
| 00–3F | c plain pixels; for 0 the next byte plus 64 |
| 40–7F | the last pixel c − 0x40 + 1 more times; for 0x40 the next byte plus 65 |
| 80–FF | a copy: bits 4 to 6 plus 2 are the length, or if they are 0 the next byte but one plus 10; the low 4 bits and the next byte are the distance less 1 |

A distance of 1 is the pixel just before.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageXMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Zyx/ImageXMG.cs)
