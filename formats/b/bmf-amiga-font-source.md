---
id: bmf-amiga-font-source
name: "BMF font source (Amiga)"
also_known_as: ["BMFC source"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bmf"]
mime_types: []
platforms: ["Amiga"]
developers: ["Adam M. Costello"]
first_released: "1992"
date_basis: "sourced: the release of BMFC 0.00"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["software that opens it"]
---

# BMF font source (Amiga)

A text language for [Amiga dot fonts](../a/amiga-bitmap-font.md). Letters are drawn with `_` and `#` signs. The program `bmfc` turns the text into a font that the Amiga can load.

## How to recognise it

The first instruction is `bitmapfont`, a name and a height. Remarks in `{ }` may stand before it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [BMFC](https://aminet.net/text/font/BMFC000.readme) (C source) | turns the text into an Amiga font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- `BMFC.doc` in [BMFC 0.00](http://aminet.net/text/font/BMFC000.lha): the maker's description of the language

## Samples

[BMFC 0.00](http://aminet.net/text/font/BMFC000.lha) has four fonts named Lucid, with 10, 12, 13 and 15 rows

## Original software

[BMFC 0.00](https://aminet.net/text/font/BMFC000.readme)

## Related formats

- [Amiga bitmap font (strike)](../a/amiga-bitmap-font.md): what comes out

## Technical specification

From the maker's description.

An instruction ends with `;`. Words are separated by spaces, tabs or new lines. Text in `{ }` is a remark, and remarks may stand inside each other. A `\` makes the next sign an ordinary one. Numbers are decimal, or hexadecimal after `$`, or binary after `%`.

| Instruction | Meaning |
|---|---|
| `bitmapfont name height` | must come first |
| `xydpi x y` | shape of a pixel |
| `colors n c c …` | the palette: *n* colours as `$RGB`, 4 bits for each part |
| `colorsym sign n` | from here on, this sign stands for colour *n* |
| `glyph b e …` | the letters from *b* to *e* |
| `nullglyph b e` | letters without width |

**`glyph`.** First come the top rows of all the letters, then the second rows, and so on, so that the letters can be seen side by side in the text. Each row is one word with a sign for each pixel. All rows of a letter have the same length. Glyph 256 stands for all characters that are not defined, and must be there.

At the start, `@`, `#`, `*` and `1` mean colour 1, the signs `2` to `9` mean 2 to 9, and `A` to `F` mean 10 to 15 in capital or small letters. All other signs mean colour 0. A font without colours has 0 and 1 only.

**Settings** have a name and a value: `antialias`, `baseline`, `bold`, `boldsmear`, `colorfont`, `depth` (bitplanes, 1 to 8), `extended`, `fgcolor`, `greyfont`, `high`, `low`, `planeonoff`, `planepick`, `proportional`, `returncode`, `revision`, `revpath` (1 is right to left), `talldot`, `underlined`, `widedot` and `xsize`.

## Open questions and notes

None recorded yet.

## Sources

- [BMFC 0.00](http://aminet.net/text/font/BMFC000.lha)
