---
id: greenfish-icon-editor
name: "Greenfish Icon Editor Pro document"
also_known_as: ["GFIE", "GFI"]
kinds: ["icon or cursor", "raster image"]
extensions: ["gfi", "gfie"]
mime_types: []
platforms: ["Windows"]
developers: ["Greenfish Software"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# Greenfish Icon Editor Pro document

The working file of Greenfish Icon Editor Pro, a free editor for icons and cursors. It keeps every page of an icon with its layers, its selection and its hot spot.

## How to recognise it

The first four bytes are `gfdt`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Greenfish Icon Editor Pro](http://greenfishsoftware.org/gfie.php) (Windows) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GFIEFormat.pas](https://github.com/JonathanILevi/gfie-src/blob/75221ceb4b29454fd487a6b50f931af202971a3b/GFIEFormat.pas), the program's own reader and writer, from a copy of its source
- [GfDataTree.cs](https://github.com/JonathanILevi/gfie-src/blob/75221ceb4b29454fd487a6b50f931af202971a3b/ImageConverter/GfDataTree.cs) and [GFIEFormat.cs](https://github.com/JonathanILevi/gfie-src/blob/75221ceb4b29454fd487a6b50f931af202971a3b/ImageConverter/GFIEFormat.cs), the same in the converter that comes with it

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ICO](../i/ico.md): what the program makes from it

## Technical specification

From the program's own source, in Pascal and in C#. No independent reader was found.

After `gfdt` comes a tree. Each node is written like this:

| Size | Meaning |
|---|---|
| 1 | `<` |
| 1 | length of the name |
| | name in UTF-8 |
| 4 | size of the data, little-endian |
| | data |
| | nodes inside this one |
| 1 | `>` |

The name of the outermost node is `\`. It has two nodes, `metadata` and `pages`.

- `metadata`: `title`, `author`, `copyright`, `comments`, `loopCount` (how often an animation runs) and `dpi`
- `pages`: `page0`, `page1` and so on, each with `layers`, `hotSpot` (`x`, `y`), `frameRate` and `dpi`
- `layers`: `size` (`x`, `y`), `layer0`, `layer1` and so on, and `selection`
- a layer: `name`, `visible`, `selected`, `image`, `opacity` and `blendMode`
- `image`: `format`, `data` and, for icons, `inversionMask`, where white means that the screen is inverted
- `selection`: `state` (`none`, `selecting` or `floating`), `mask`, `image`, `box`, `angle` and `depth`

A picture is a whole PNG file (`format` is `png`) or a whole BMP file (`bmp`). The program writes PNG when the user chose compression.

**Ways of mixing layers:** `normal`, `mask`, `behind`, `dissolve`, `hue`, `hueShift`, `saturation`, `darken`, `multiply`, `colorBurn`, `linearBurn`, `darkerColor`, `lighten`, `screen`, `colorDodge`, `linearDodge`, `lighterColor`, `overlay`, `softLight`, `hardLight`, `vividLight`, `linearLight`, `pinLight`, `hardMix`, `difference`, `exclusion`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Endings `.gfi` and `.gfie`: [TrID's list](https://mark0.net/soft-trid-deflist-g.html)
- [GFIEFormat.pas](https://github.com/JonathanILevi/gfie-src/blob/75221ceb4b29454fd487a6b50f931af202971a3b/GFIEFormat.pas)
- [GfDataTree.cs](https://github.com/JonathanILevi/gfie-src/blob/75221ceb4b29454fd487a6b50f931af202971a3b/ImageConverter/GfDataTree.cs)
- [GFIEFormat.cs](https://github.com/JonathanILevi/gfie-src/blob/75221ceb4b29454fd487a6b50f931af202971a3b/ImageConverter/GFIEFormat.cs)
