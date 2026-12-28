---
id: godot-c64-font
name: "GoDot font (Commodore 64)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Commodore 64"]
developers: ["Arndt Dettke"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# GoDot font (Commodore 64)

A font for GoDot, a program for working on pictures on the Commodore 64. Every letter is a file of its own, a small picture with 16 colours or greys. One more file describes the font and gives the widths. A module of GoDot puts the letters into a picture one at a time.

## How to recognise it

The describing file is called `fnt.` and the name of the font. It has 116 bytes, starts with `GOD5` and ends with the byte `AD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GoDot | the modules `ldr.Fonts` and Titler |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: loader for fonts](https://www.godot64.de/german/l_fonts.htm) (in German)

## Samples

- [godotfonts.zip](http://www.godot64.de/download/godotfonts.zip), the fonts on the [font page](https://www.godot64.de/german/fonts.htm) of the program

## Original software

None recorded yet.

## Related formats

- [GoDot](../g/godot.md): the program's picture format

## Technical specification

There is no load address, which other Commodore 64 files have at the start.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GOD5` |
| 4 | 1 | width of a character in tiles |
| 5 | 1 | height in tiles |
| 6 | 1 | baseline in pixels, counted from the bottom |
| 7 | 12 | name of the font |
| 19 | 96 | width of each of the 96 characters in pixels |
| 115 | 1 | `AD` |

A tile is 8 × 8 pixels.

The files with the letters are clips, pieces of a GoDot picture. A letter's file has the letter as its name, such as `a` or `A`. Signs that cannot be in a name are written out: `quote`, `colon`, `dash`, `s-z` for ß, `a-uml` for ä. A font need not have all 96.

## Open questions and notes

- The page does not give the order of the 96 widths.

## Sources

- Date: no source
- [GoDot: loader for fonts](https://www.godot64.de/german/l_fonts.htm)
