---
id: opentype-bitmap-font
name: "OpenType Bitmap Font (OTB)"
also_known_as: ["OTB"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["otb"]
mime_types: []
platforms: ["X Window System", "Unix"]
developers: ["X Consortium"]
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
needs: ["date", "samples"]
---

# OpenType Bitmap Font (OTB)

A TrueType or OpenType file that holds only bitmaps and no outlines. The X Window System uses it. With it a bitmap font can have the names, the Unicode table and the measures of a modern font.

## How to recognise it

It starts like other TrueType and OpenType fonts. It differs in its tables: `EBLC` and `EBDT` are there, and `glyf` has a length of 0.

## Versions and variants

There is no common rule for fonts with nothing but bitmaps:

| Kind | Bitmaps in | Other marks |
|---|---|---|
| X Window System, `.otb` | `EBLC`, `EBDT` | empty `glyf`, one entry in `loca`, normal `head` |
| Apple | `bloc`, `bdat` | `bhed` in place of `head`, no `glyf`, `loca`, `hhea` or `hmtx` |
| FontForge's way for Windows | `EBLC`, `EBDT` | `glyf` and `loca` with an empty outline for every glyph, and a table `EBSC` that offers the nearest size |

## What opens it

| Program | What it does |
|---|---|
| [FontForge](https://fontforge.org/) | writes all three kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FontForge: several formats for bitmap only sfnts](https://fontforge.org/docs/techref/bitmaponlysfnt.html)

## Samples

None recorded yet.

## Original software

- [FontForge](https://fontforge.org/): writes the kinds listed above
- [FontForge for Arch Linux](https://archive.org/details/archlinux_pkg_fontforge): packages of many versions

## Related formats

- [Portable Compiled Format (PCF)](../p/portable-compiled-format.md): the older font of the X Window System

## Technical specification

The file is a normal TrueType container: a list of tables, each with a name of four letters, an offset and a length, high byte first.

- `EBDT` holds the pictures of the glyphs. `EBLC` says for each size where they are.
- `head` is the normal table. In Apple's kind it is called `bhed` but has the same content.
- `maxp` gives the number of glyphs with a bitmap. It does not fit the length of `loca`, which has only one entry.
- The tables with the measures are there as far as they are needed.

Apple's `bloc` and `bdat` have the same layout as `EBLC` and `EBDT`.

## Open questions and notes

- This page rests on FontForge's description alone. Its author worked Apple's kind out from Apple's texts and from a few fonts.

## Sources

- Date: no source
- [FontForge: several formats for bitmap only sfnts](https://fontforge.org/docs/techref/bitmaponlysfnt.html)
