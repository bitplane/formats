---
id: birdfont-project
name: "BirdFont project (BF)"
also_known_as: []
kinds: ["font"]
extensions: ["bf"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Johan Mattsson"]
first_released: "<=2013"
date_basis: "sourced limit: the first year in the copyright line of the source"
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

# BirdFont project (BF)

Fonts in the making, as the open font editor BirdFont keeps them. The file holds the outlines, old versions of a letter, and pictures that lie behind it to trace. A finished font leaves the program as TTF, OTF or SVG.

## How to recognise it

It is an XML file with the root `<font>`. Near the start stands `<format>` with the version of the format.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [BirdFont](https://github.com/johanmattssonm/birdfont) (Windows, macOS, Linux; open source) | opens, saves, and exports to common font formats |

## Documentation

- [`BirdFontFile.vala`](https://github.com/johanmattssonm/birdfont/blob/9865e6611e0bf00cbc5742ae1aab6eca4d04f072/libbirdfont/BirdFontFile.vala), the reader and writer
- [BirdFont](https://www.birdfont.org/)

## Samples

None recorded yet.

## Original software

[BirdFont](https://www.birdfont.org/), open source.

## Related formats

- [Unified Font Object (UFO)](../u/unified-font-object.md): another open form for fonts in the making
- [OpenType and TrueType font](../o/opentype-font.md): the finished font

## Technical specification

From BirdFont's own source, which writes version 2.5. Some of the tags in `<font>`:

| Tag | Content |
|---|---|
| `format` | version of the format |
| `program` | version of BirdFont and the system it ran on |
| `collection` | all versions of one letter |
| `glyph` | one version of a letter, with its left and right edge |
| `layer`, `path` | the outline; the points are a text in `data` |
| `kerning` | pairs of letters that stand closer or wider |
| `ligature` | letters that become one sign |
| `background` | place of a picture to trace |
| `images` | list of the pictures, with place, size and rotation |
| `background-image` | a picture itself: a PNG file as base64 text |

## Open questions and notes

None recorded yet.

## Sources

- [`BirdFontFile.vala`](https://github.com/johanmattssonm/birdfont/blob/9865e6611e0bf00cbc5742ae1aab6eca4d04f072/libbirdfont/BirdFontFile.vala)
- [BirdFont](https://www.birdfont.org/)
