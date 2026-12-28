---
id: bannermania-banner
name: "BannerMania banner"
also_known_as: []
kinds: ["vector"]
extensions: ["bnr"]
mime_types: []
platforms: ["DOS", "Classic Mac OS", "Apple II"]
developers: ["Christopher Schardt", "Dane Bigham", "Presage", "Pixellite Group", "Broderbund"]
first_released: "<=1989"
date_basis: "sourced limit: the year of version 1.0 of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# BannerMania banner

Banners and signs of BannerMania, a program that bends big letters into shapes and gives them shadows and outlines. The file holds the words, the names of the fonts and the settings, and no picture.

## How to recognise it

The file starts with `D1 BA 01 00`. TrID's list gives this from 8 files, and the one sample that was opened agrees. The font names inside end in `.FNT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BannerMania (DOS, Macintosh, Apple II, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bnr.trid.xml)

## Samples

- `INSANE.BNR` (466 bytes, 1991), in the archive of [BannerMania 1.0](https://archive.org/details/BannerMania1.01989) at the Internet Archive
- `FSAL.BNR` (466 bytes), in [another copy of the program](https://archive.org/details/Bannermania): [direct link](https://archive.org/download/Bannermania/Bannermania/data/FSAL.BNR)

## Original software

- [BannerMania](https://winworldpc.com/product/bannermania) at WinWorld
- [BannerMania 1.0](https://archive.org/details/BannerMania1.01989) (1989, DOS) at the Internet Archive, with 19 fonts and a banner
- [BannerMania for the Apple II](https://archive.org/details/wozaday_BannerMania_800K) (1990) at the Internet Archive

The programs were not run for this page.

## Related formats

- [BannerMania font](../b/bannermania-font.md): the letters, which the banner only names

## Technical specification

No description was found. This is what can be seen in one sample of 466 bytes, a DOS file. All places are from this file alone and may differ in others.

| Offset | Content |
|---|---|
| 0 | `D1 BA 01 00` |
| 4 | `insane hussein`, probably the title, then zeros |
| 43 | the first line, `Down  with`, between two bytes `85` |
| 106 | the second line, `Insane Hussein` |
| 302 | the file name of the first line's font, 13 bytes |
| 315 | the file name of the second line's font, 13 bytes |
| 328 | the name of the first font, `Hollywood`, 41 bytes |
| 369 | the name of the second font, 41 bytes |
| 410 | 56 bytes of settings for shape, colour and shadow, not worked out |

## Open questions and notes

- The settings at the end. A few banners saved with one change each would show them
- Whether the Macintosh and Apple II files are the same

## Sources

- [BannerMania at WinWorld](https://winworldpc.com/product/bannermania)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/b/bnr.trid.xml)
- File list of [the other copy](https://archive.org/details/Bannermania)
