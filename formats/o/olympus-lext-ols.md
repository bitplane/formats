---
id: olympus-lext-ols
name: "Olympus LEXT OLS3000"
also_known_as: ["OLS"]
kinds: ["scientific or geospatial"]
extensions: ["ols"]
mime_types: []
platforms: []
developers: ["Olympus"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Olympus LEXT OLS3000

Measurements from the Olympus LEXT OLS3000 laser microscope. It is a TIFF file with one picture for brightness and one for height.

## How to recognise it

A TIFF file whose comment begins with `System Name =         OLS`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ols.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ols.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. A search of the titles on archive.org gave nothing. The maker's pages on olympus-ims.com and evidentscientific.com could not be read.

## Related formats

- [Olympus LEXT](../o/olympus-lext.md): the format of the later models
- [TIFF](../t/tiff.md): the container

## Technical specification

From Gwyddion's source. No second reader was found.

The first picture of the TIFF file is the brightness, the second one the height. Both have whole numbers.

The comment is text in sections. A section starts with its name in square brackets and closes with the same name and `End`. `[Data 1 Info]` belongs to the first picture, `[Data 2 Info]` to the second. Two values are needed:

| Name | Meaning |
|---|---|
| `XY Convert Value` | size of a pixel in nanometres |
| `Z Convert Value` | height of one step |

## Open questions and notes

None recorded yet.

## Sources

- Date: [ols.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/ols.c)
