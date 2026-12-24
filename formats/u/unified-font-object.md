---
id: unified-font-object
name: "Unified Font Object (UFO)"
also_known_as: ["UFO", "GLIF", "Glyph Interchange Format"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["ufo", "ufoz", "glif"]
mime_types: []
platforms: []
developers: ["Tal Leming", "Just van Rossum", "Erik van Blokland"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "Unified Font Object"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["samples"]
---

# Unified Font Object (UFO)

An open format for fonts that are still being designed. A font is a folder of small text files, one for each letter, so that several programs and people can work on it. Since version 3 the folder can also be one file, `.ufoz`.

## How to recognise it

A folder with the ending `.ufo` and a file `metainfo.plist` in it. A `.glif` file is XML with `<glyph` as its first element. A `.ufoz` file is a ZIP archive.

## Versions and variants

| Version | Year |
|---|---|
| 1 | 2004 |
| 2 | 2009 |
| 3 | 2012 |
| 4 | in work |

## What opens it

| Program | What it does |
|---|---|
| [fontTools](https://github.com/fonttools/fonttools) (Python) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Unified Font Object](https://unifiedfontobject.org/), the home of the format with all versions
- [UFO 3](https://unifiedfontobject.org/versions/ufo3/) and [Glyph Interchange Format](https://unifiedfontobject.org/versions/ufo3/glyphs/glif/), the specification

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FontLab VFB](../f/fontlab-vfb.md): can be turned into UFO

## Technical specification

From the specification of version 3.

**Files in the folder**

| Name | What it holds |
|---|---|
| `metainfo.plist` | version and the program that made it |
| `fontinfo.plist` | names and measures of the font |
| `groups.plist`, `kerning.plist` | groups of glyphs and distances between them |
| `features.fea` | rules for ligatures and the like |
| `lib.plist` | data of programs |
| `layercontents.plist` | list of layers |
| `glyphs` | folder with `contents.plist`, which lists the glyphs, and a `.glif` file for each |
| `images`, `data` | PNG pictures, other data |

**A `.glif` file** is XML. `glyph` has a name and the format, 2, and in it:

| Element | Meaning |
|---|---|
| `advance` | width and height for the next letter |
| `unicode` | the character, in hex |
| `image` | a PNG picture behind the outline, with a matrix and a colour |
| `guideline`, `anchor`, `note` | aids for the designer |
| `outline` | the shape |
| `lib` | data of programs |

`outline` has `contour` and `component`. A component puts in another glyph with a matrix of six numbers. A contour is a list of `point`, each with `x`, `y` and a type:

| Type | Meaning |
|---|---|
| `move` | begins an open line. Without it the contour is closed |
| `line` | straight line to this point |
| `offcurve` | point that pulls a curve; also when no type is given |
| `curve` | end of a cubic Bézier curve |
| `qcurve` | end of a quadratic curve |

## Open questions and notes

None recorded yet.

## Sources

- Years: [Unified Font Object](https://unifiedfontobject.org/)
- Developers: [Wikipedia: Unified Font Object](https://en.wikipedia.org/wiki/Unified_Font_Object)
- [UFO 3](https://unifiedfontobject.org/versions/ufo3/)
- [Glyph Interchange Format](https://unifiedfontobject.org/versions/ufo3/glyphs/glif/)
