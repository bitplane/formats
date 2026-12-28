---
id: halo-1-font
name: "Halo font tag"
also_known_as: ["Halo: Combat Evolved font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["font"]
mime_types: []
platforms: ["Windows"]
developers: ["Bungie"]
first_released: "<=2004"
date_basis: "sourced limit: the Halo Editing Kit, which uses these files, is dated 23 August 2004, [Halo Maps](https://halomaps.org/hce/detail.cfm?fid=411)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Halo font tag

The fonts of the first Halo, as the game's editing kit keeps them. Everything in the game is a "tag", a file for one thing with a common header, and a font is one kind of tag. Each character is a small picture with soft edges.

## How to recognise it

`font` at offset 36 and `blam` at offset 60.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [invader](https://github.com/SnowyMouse/invader) | free tools for making tags. `invader-font` makes a font tag from a TrueType or OpenType font |
| [Reclaimer](https://github.com/Sigmmma/reclaimer) | library for tags, used by the editor Mozzarilla |
| Tool, Guerilla | the game's own editing kit |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [c20: font tag](https://c20.reclaimers.net/h1/tags/font/)
- invader: [layout](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/hek/definition/font.json), [`font.cpp`](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/parser/compile/font.cpp), which draws text, and the [common header](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/include/invader/tag/hek/header.hpp)
- Reclaimer: [`font.py`](https://github.com/Sigmmma/reclaimer/blob/a0a56ca7e95957e4cef165f606ae6ab6b659113a/reclaimer/hek/defs/font.py) and [`common_descs.py`](https://github.com/Sigmmma/reclaimer/blob/a0a56ca7e95957e4cef165f606ae6ab6b659113a/reclaimer/common_descs.py)

## Samples

None recorded yet.

## Original software

- [Halo Editing Kit](https://halomaps.org/hce/detail.cfm?fid=411): by Gearbox Software, for Halo Custom Edition, 23 August 2004, about 277 MB, at Halo Maps
- [Halo Custom Edition 1.0.10](https://archive.org/details/halo_custom_edition_v1.0.10_EN): ZIP file (201,114,361 bytes)
- [Halo Custom Edition 1.10](https://archive.org/details/halo-custom-edition-v-1.10): 7z file (97,046,282 bytes)
- [Halo, trial version](https://archive.org/details/halo-trial-setup): `HaloTrialSetup.exe` (137,398,872 bytes)

The kit works on single tags. The games hold them packed together in their maps.

## Related formats

None known.

## Technical specification

Numbers have the high byte first. This is the file of the editing kit. In the finished maps of the game, the same structures are in memory order.

**Header, 64 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 36 | not used |
| 36 | 4 | `font` |
| 40 | 4 | checksum |
| 44 | 4 | 64, size of the header |
| 48 | 8 | not used |
| 56 | 2 | version, 1 |
| 58 | 2 | 255 |
| 60 | 4 | `blam` |

**Font, 156 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 64 | 4 | flags |
| 68 | 2 | height above the baseline |
| 70 | 2 | height below it |
| 72 | 2 | space at the top |
| 74 | 2 | space at the left; the game works it out as a fifth of the two heights together |
| 76 | 36 | not used |
| 112 | 12 | tables from code to character, only filled in finished maps |
| 124 | 4 × 16 | names of other fonts for bold, italic, condensed and underlined text |
| 188 | 12 | characters |
| 200 | 20 | pixels |

A field of 12 bytes stands for a list and starts with the number of its entries (4 bytes). A field of 16 bytes stands for another tag: its kind (4), 4 bytes, the length of its name (4), 4 bytes. The field of the pixels starts with their size (4 bytes). What is meant follows after the 156 bytes, in the order of the fields. A name ends with a zero, which the length does not count. If the length is 0, there is nothing.

**Character, 20 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | code, Unicode |
| 2 | 2 | step to the next character |
| 4 | 2 | width of the picture |
| 6 | 2 | height |
| 8 | 2 | how far the picture starts left of the pen, with sign |
| 10 | 2 | height of the top row above the baseline, with sign |
| 12 | 2 | used by the game only |
| 14 | 2 | not used |
| 16 | 4 | place of the picture in the pixels |

A pixel has one byte, 0 clear to 255 solid. The top row comes first, and rows are not filled up. The colour comes from the game.

The game shifts all text right by the space at the left, and up by the space at the top. A line is as high as both heights together.

## Open questions and notes

- The three sources allow different numbers of characters: 32000, 32767 and 65535. The first is the limit of the editing kit.
- How the game draws text is taken from invader, which copies it.

## Sources

- [c20: font tag](https://c20.reclaimers.net/h1/tags/font/)
- invader, [`font.json`](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/hek/definition/font.json), [`font.cpp`](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/src/tag/parser/compile/font.cpp)
- Reclaimer, [`font.py`](https://github.com/Sigmmma/reclaimer/blob/a0a56ca7e95957e4cef165f606ae6ab6b659113a/reclaimer/hek/defs/font.py)
- [common header](https://github.com/SnowyMouse/invader/blob/20a23018f34cecb2fa33f046a6b2c29cd8341f34/include/invader/tag/hek/header.hpp)
- [`common_descs.py`](https://github.com/Sigmmma/reclaimer/blob/a0a56ca7e95957e4cef165f606ae6ab6b659113a/reclaimer/common_descs.py)
- [Halo Editing Kit at Halo Maps](https://halomaps.org/hce/detail.cfm?fid=411)
