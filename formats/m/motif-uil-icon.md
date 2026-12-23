---
id: motif-uil-icon
name: "Motif UIL icon"
also_known_as: ["UIL"]
kinds: ["text or character art"]
extensions: ["uil"]
mime_types: []
platforms: ["Unix"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "samples"]
---

# Motif UIL icon

An icon written as text in UIL, the language that describes windows and buttons for Motif, a toolkit for Unix programs.

## How to recognise it

It is plain text with the words `color_table` and `icon`. Files written by ImageMagick begin with `/* UIL */`. The extension is `.uil`.

## Versions and variants

None recorded yet.

## What opens it

No program was found that turns such a file into a picture.

| Program | What it does |
|---|---|
| Motif's UIL compiler | builds the icon into a program |
| ImageMagick | writes only |
| [Netpbm `pamtouil`](https://netpbm.sourceforge.net/doc/pamtouil.html) | writes only |

## Documentation

No description by Motif's makers was looked at. ImageMagick's source shows the layout.

## Samples

- any can be made with netpbm's pamtouil

## Original software

- [Netpbm](https://netpbm.sourceforge.net/) and [ImageMagick](https://imagemagick.org/): both write such files

## Related formats

- [XPM](../x/xpm.md): a similar text format for icons in C programs

## Technical specification

From ImageMagick's source. The text has two parts:

- `color_table(...)` gives each colour a name and one or more characters. `background color` stands for transparent.
- `icon(color_table = ..., ...)` has one string per row of pixels, made of those characters.

## Open questions and notes

- An earlier version of this page counted ImageMagick as a reader. It only writes the format.

## Sources

- Date: no source
- [im: `coders/uil.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/uil.c)
- <https://man.archlinux.org/man/pamtouil.1.en>
- [Manual of `pamtouil`](https://netpbm.sourceforge.net/doc/pamtouil.html)
