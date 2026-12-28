---
id: xbox-xtf-font
name: "Xbox font (XTF)"
also_known_as: []
kinds: ["vector"]
extensions: ["xtf"]
mime_types: []
platforms: ["Xbox"]
developers: ["Microsoft"]
first_released: ">=2001"
date_basis: "sourced limit: the year of the console"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Xbox font (XTF)

Fonts of the Dashboard, the screen that the first Xbox shows without a game. Letters are flat shapes made of triangles. Two fonts are known, `Xbox.xtf` and `XBox Book.xtf`, drawn by Steve Matteson.

## How to recognise it

`XTF0`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [xtf-converter](https://github.com/xboxdev/xtf-converter) (Python) | makes an SVG font from the two Dashboard fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XboxDevWiki: Xtf](https://xboxdevwiki.net/Xtf): layout
- [XTF reader by JayFoxRox](https://gist.github.com/JayFoxRox/3749698d1ae590608433672bffecba5a) (Python source)
- Microsoft: [GLYPHSET](https://learn.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-glyphset) and [GLYPHMETRICSFLOAT](https://learn.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-glyphmetricsfloat), the two Windows structures in the file

## Samples

From the Dashboard 5960:

- [`Xbox.xtf`](https://archive.org/download/xbox-dashboard-5960/Xbox%20Dashboard%205960.zip/Xbox.xtf) (15,613,736 bytes)
- [`XBox Book.xtf`](https://archive.org/download/xbox-dashboard-5960/Xbox%20Dashboard%205960.zip/XBox%20Book.xtf) (17,068,868 bytes)
- [`fonts/Xbox.xtf`](https://archive.org/download/xbox-dashboard-5960/Xbox%20Dashboard%205960.zip/fonts%2FXbox.xtf) (19,124,720 bytes)
- [`fonts/XBox Book.xtf`](https://archive.org/download/xbox-dashboard-5960/Xbox%20Dashboard%205960.zip/fonts%2FXBox%20Book.xtf) (14,440,996 bytes)

## Original software

- [Xbox Dashboard 5960](https://archive.org/details/xbox-dashboard-5960), Microsoft, the files of the Dashboard for the first Xbox

## Related formats

None known.

## Technical specification

From XboxDevWiki and the reader's source. Numbers have the low byte first.

- `XTF0`
- length of the name, 4 bytes, and the name with a zero byte in that length
- the characters, in the Windows structure `GLYPHSET`: its size, flags, number of characters and number of ranges, 4 bytes each; then for each range the first character and the number of characters, 2 bytes each
- for each character 28 bytes: six numbers of the type float (width and height of the box, x and y of the origin, step to the next letter across and down) and the offset of the shape in the file, 4 bytes
- the shapes, in the order of the ranges

A shape begins with the number of indices and the number of points, 2 bytes each. Each index has 2 bytes. Each point has two floats, x and y. Three indices make a triangle.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Xbox (console)](https://en.wikipedia.org/wiki/Xbox_(console))
- [XboxDevWiki: Xtf](https://xboxdevwiki.net/Xtf)
- [XTF reader by JayFoxRox](https://gist.github.com/JayFoxRox/3749698d1ae590608433672bffecba5a)
- [GLYPHSET](https://learn.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-glyphset)
- [GLYPHMETRICSFLOAT](https://learn.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-glyphmetricsfloat)
