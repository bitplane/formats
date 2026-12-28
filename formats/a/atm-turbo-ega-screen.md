---
id: atm-turbo-ega-screen
name: "ATM Turbo 2+ EGA screen"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["ATM Turbo"]
developers: []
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

# ATM Turbo 2+ EGA screen

The screen of the ATM Turbo 2+, a later computer of the ZX Spectrum's family, in its mode of 320 by 200 pixels and 16 colours. The pixels are spread over four pages of the memory, and the file has the pages one after the other.

## How to recognise it

There is no signature. The size is 32,128 or 32,896 bytes.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 32,128 bytes | the four pages follow each other without a gap | [zx-image: AtmegaLoader.php](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/ZxImage/Plugin/Atmega/AtmegaLoader.php) |
| 32,896 bytes | 192 unused bytes after each page | the same |

## What opens it

| Program | What it does |
|---|---|
| [zx-image](https://github.com/moroz1999/zx-image) | shows the picture, with fixed colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [zx-image: atmega.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/atmega.md): a short description; it names the wrong bits for the second pixel, see below
- [zx-image: AtmegaPixelParser.php](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/ZxImage/Plugin/Atmega/AtmegaPixelParser.php): the order of the pixels

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for programs of the ATM Turbo.

## Related formats

- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md): the screen of the ZX Spectrum itself

## Technical specification

Four pages of 8,000 bytes come first, each with 40 bytes for every row and the top row first. In the longer kind 192 unused bytes follow each page. At the end are 128 bytes; zx-image calls the first 21 a palette, but skips them.

A byte holds two pixels next to each other:

| Pixel | Bits, the highest first |
|---|---|
| left | 6, 2, 1, 0 |
| right | 7, 5, 4, 3 |

Eight pixels take one byte of each page: page 0 has the pixels 0 and 1, page 1 has 2 and 3, page 2 has 4 and 5, page 3 has 6 and 7.

zx-image always draws with these colours: black, blue, red, magenta, green, cyan, yellow and light grey, then the same again brighter; colour 8 is black like colour 0. For a colour byte it takes bit 1 as the high and bit 6 as the low bit of red, 4 and 7 for green, 0 and 5 for blue.

## Open questions and notes

- The description in the same repository says that the right pixel is made of bits 7 and 3 to 1. That would use some bits twice and never use others, so the bits of the program are given here.
- The repository of zx-image has files for AI assistants (`AGENTS.md`, `CLAUDE.md`), but no commit among those checked is marked as written with one.
- What the bytes at the end mean isn't confirmed.

## Sources

- Date: no source
- [Wikipedia: ATM (computer)](https://en.wikipedia.org/wiki/ATM_(computer))
- [zx-image: atmega.md](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/docs/formats/atmega.md)
- [zx-image: AtmegaPixelParser.php](https://github.com/moroz1999/zx-image/blob/0cc993f84272e0e79fb839ce004ce1cf86b07217/ZxImage/Plugin/Atmega/AtmegaPixelParser.php)
