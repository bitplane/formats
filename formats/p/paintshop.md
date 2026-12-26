---
id: paintshop
name: "PaintShop (Atari ST)"
also_known_as: []
kinds: ["raster"]
extensions: ["da4", "psc"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "<=1991"
date_basis: "sourced; between 1989 and 1991"
registry_ids:
  just_solve: "PaintShop (Atari ST)"
  pronom: ["fmt/1733"]
  wikidata: []
  loc: []
  dexvert: ["paintShop"]
opened_by: "open tool"
status: researched
needs: []
---

# PaintShop (Atari ST)

PaintShop is a black-and-white paint program for the Atari ST, written between 1989 and 1991 in GFA BASIC; later versions are called PaintShop Plus. It loads and saves several other formats, and its own packed one, PSC.

## How to recognise it

`.psc` files begin with `tm89`. The next four bytes name the program that wrote the file: `PS` and two version bytes for PaintShop, `sp` for snapPSC. `.da4` files have no signature.

## Versions and variants

| Variant | What it is | Source |
|---|---|---|
| `.psc` | compressed, any size; PaintShop itself stops at 640x400 | [author's description](https://github.com/thmuch/tosgem-image-reader/blob/510aeed2e3ca3df8330f7a95a849899ef7f0df78/docs/PaintShopCompressed.md) |
| `.da4` | plain 640x800 bitmap | [RECOIL's `recoil.fu`, line 12461](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12461) |

PRONOM: [fmt/1733](https://pronom.nationalarchives.gov.uk/fmt/1733), PaintShop Plus Compressed Format.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads `.da4`, through dexvert |
| RECOIL | reads `.psc` up to 640x400 and `.da4`; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PaintShop Compressed (PSC)](https://github.com/thmuch/tosgem-image-reader/blob/510aeed2e3ca3df8330f7a95a849899ef7f0df78/docs/PaintShopCompressed.md), by the program's author, from the manual's appendix
- [Atari-Forum Wiki: PaintShop](https://temlib.org/AtariForumWiki/index.php/PaintShop_file_format): `.PSC` with its codes, and the plain `.DA4`

## Samples

- [dexvert samples: paintShop](https://sembiance.com/fileFormatSamples/image/paintShop/)

## Original software

- PaintShop Plus 2.03, shareware, listed at [AtariUpToDate](http://www.atariuptodate.de/en/675/paintshop-plus)

## Related formats

None recorded yet.

## Technical specification

Big-endian, one bit per pixel. The header is 14 bytes: `tm89`, four bytes for the program (by the Atari-Forum Wiki `PS` and the version, `00 CB` for 2.03), a byte that is always 2, a header length (always 1), then width minus 1 and height minus 1 as 16-bit words.

The rest works a line at a time, each with a control byte: 0 is a white line, 200 a black one, 10 and 12 repeat the last line (the next byte plus 1, or plus 257, times), 100 and 102 fill a line with a repeated byte or word, 110 is followed by a plain line, and 255 ends the file. Control byte 99 right after the header means the whole picture is uncompressed. A row is filled up to a whole byte, the leftmost pixel is in the highest bit, and 1 is black.

## Open questions and notes

None recorded yet.

## Sources

- Date: the author's [format description](https://github.com/thmuch/tosgem-image-reader/blob/510aeed2e3ca3df8330f7a95a849899ef7f0df78/docs/PaintShopCompressed.md); version 2.03 is dated [10 November 1992](http://www.atariuptodate.de/en/675/paintshop-plus)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PaintShop_(Atari_ST)), CC0
- [dexvert: `src/format/image/paintShop.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/paintShop.js)
- [recoil: `recoil.fu` line 12552](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12552)
- [Atari-Forum Wiki: PaintShop](https://temlib.org/AtariForumWiki/index.php/PaintShop_file_format)
