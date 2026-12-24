---
id: glyphs-source
name: "Glyphs source file"
also_known_as: ["Glyphs file format"]
kinds: ["vector"]
extensions: ["glyphs", "glyphspackage"]
mime_types: []
platforms: ["macOS"]
developers: ["Georg Seibert", "Glyphs"]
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

# Glyphs source file

The working file of Glyphs, a font editor for the Mac. It holds the outlines of all letters in all weights, with spacing, kerning, hints and the settings for the finished fonts. It is plain text, so it can be compared and kept in version control.

## How to recognise it

The text begins with `{`, and near the top stand the keys `.appVersion` and, from version 3 on, `.formatVersion = 3;`. A file without `.formatVersion` is version 2 or older.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 2 | Outlines and components in the separate lists `paths` and `components`; no `.formatVersion` | [Glyphs: version 2](https://github.com/schriftgestalt/GlyphsSDK/blob/733fa233bbfa30e8b4057539b3b8032ee5a06916/GlyphsFileFormat/GlyphsFileFormatv2.md) |
| 3 | `.formatVersion`; one list `shapes`; new lists for axes, metrics, stems and numbers; separate kerning for left-to-right, right-to-left and vertical text; attributes for colour, strokes and gradients | [Glyphs: version 3](https://github.com/schriftgestalt/GlyphsSDK/blob/733fa233bbfa30e8b4057539b3b8032ee5a06916/GlyphsFileFormat/GlyphsFileFormatv3.md) |
| `.glyphspackage` | A folder instead of one file, with `fontinfo.plist`, `order.plist`, `UIState.plist` and one file per letter in `glyphs` | [Glyphs: version 3](https://github.com/schriftgestalt/GlyphsSDK/blob/733fa233bbfa30e8b4057539b3b8032ee5a06916/GlyphsFileFormat/GlyphsFileFormatv3.md) |

## What opens it

| Program | What it does |
|---|---|
| [glyphsLib](https://github.com/googlefonts/glyphsLib/tree/a8ceb2343814bee4d7edab84a212264cfd8b7df7) | Python library by Google Fonts; reads and writes the files and turns them into other font sources |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Glyphs File Format, version 3](https://github.com/schriftgestalt/GlyphsSDK/blob/733fa233bbfa30e8b4057539b3b8032ee5a06916/GlyphsFileFormat/GlyphsFileFormatv3.md): full description by the maker, with a list of changes.
- [Glyphs File Format, version 2](https://github.com/schriftgestalt/GlyphsSDK/blob/733fa233bbfa30e8b4057539b3b8032ee5a06916/GlyphsFileFormat/GlyphsFileFormatv2.md): the same for the older form.

## Samples

None recorded yet.

## Original software

- [Glyphs](https://glyphsapp.com/), sold by its maker.

## Related formats

- [Photofont](../p/photofont.md) and [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md), other font formats.

## Technical specification

**Text.** A property list in the old NeXT style, in UTF-8: `{ key = value; }` for dictionaries, `( a, b )` for lists, `< 0fbd >` for bytes. Numbers stand without quotes; a text that looks like a number is put in quotes. True and false are `1` and `0`. There are no comments. Keys are sorted by the alphabet, and most empty lists are left out.

**Top level.** Needed are `.appVersion`, `.formatVersion` (version 3), `fontMaster` (the drawn weights), `glyphs`, `unitsPerEm`, `versionMajor` and `versionMinor`. Others hold the family name, axes, features, classes, kerning, `instances` (the fonts to make) and `userData`.

**Letters.** Each entry of `glyphs` has a list of `layers`. A layer has an ID, `width`, and lists of anchors, guides and hints. A layer whose ID is that of a master is the drawing for that master; others name their master in `associatedMasterId`. A layer can have a `background` with the same lists.

**Outlines, version 3.** `shapes` holds paths and components.

- A path has `closed` and `nodes`. A node is a list on one line: x, y, type, and sometimes a dictionary of attributes. The types are `m` move, `l` line, `c` cubic curve, `q` quadratic curve and `o` a control point off the curve. An `s` after it means a smooth node, `R` or `C` a node that belongs to the right side or the centre, `X` a locked node.
- A component names another letter in `ref` and has a position, a scale, an angle and a slant.
- `attr` gives a shape a fill colour, a stroke colour and width, a gradient or a shadow.

`unitsPerEm` says how many units go into the size of the font.

**Pictures.** `backgroundImage` places a picture file under a layer as a guide: its path, crop, position, scale, slant and angle. The picture itself isn't in the file.

## Open questions and notes

- A newer program version writes further changes; the maker's text for version 3 mentions some that start "in version 4".

## Sources

- Date: no source
- [Glyphs File Format, version 3](https://github.com/schriftgestalt/GlyphsSDK/blob/733fa233bbfa30e8b4057539b3b8032ee5a06916/GlyphsFileFormat/GlyphsFileFormatv3.md)
- [Glyphs File Format, version 2](https://github.com/schriftgestalt/GlyphsSDK/blob/733fa233bbfa30e8b4057539b3b8032ee5a06916/GlyphsFileFormat/GlyphsFileFormatv2.md)
