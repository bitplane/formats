---
id: playground-mvec-font
name: "Playground SDK font (MVEC)"
also_known_as: []
kinds: ["vector"]
extensions: ["mvec"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["PlayFirst"]
first_released: "<=2006"
date_basis: "sourced limit: the fonts of the game Diner Dash 2, 17 April 2006; work on the program began in 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["software that opens it"]
---

# Playground SDK font (MVEC)

Fonts for games made with the Playground SDK by PlayFirst. The outlines are quadratic curves. The tool `swf2mvec` makes a font from a Flash file.

## How to recognise it

The file starts with `MVC4`, by the maker's guide.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Playground SDK (Windows, macOS) | games built with it draw text with these fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Playground SDK Reference Guide](https://archive.org/details/playground-sdk-2pdf) by PlayFirst, at the Internet Archive. Chapter 13 describes the whole format

## Samples

- In the source of the game Balloon Storm: [`DomCasualStd.mvec`](https://github.com/janvanderkamp/balloon_storm/blob/314098e1763899f10bb87cc902cd5292a98230da/assets/fonts/DomCasualStd.mvec) (27,809 bytes), [`DomCasualStd-Bold.mvec`](https://github.com/janvanderkamp/balloon_storm/blob/314098e1763899f10bb87cc902cd5292a98230da/assets/fonts/DomCasualStd-Bold.mvec) (29,030 bytes), [`arial.mvec`](https://github.com/janvanderkamp/balloon_storm/blob/314098e1763899f10bb87cc902cd5292a98230da/assets/fonts/arial.mvec) (76,844 bytes). The last begins with `MVC4`, as the guide says
- In games by PlayFirst, perhaps a changed copy, [Diner Dash Collection](https://archive.org/details/diner.-dash.-collection): [`corona.mvec`](https://archive.org/download/diner.-dash.-collection/Diner.Dash.Collection.zip/Diner.Dash.Collection/Diner%20Dash%20Collection/Diner%20Dash%20-%20Flo%20On%20The%20Go/assets/fonts/corona.mvec) (32,556 bytes), [`mercurius.mvec`](https://archive.org/download/diner.-dash.-collection/Diner.Dash.Collection.zip/Diner.Dash.Collection/Diner%20Dash%20Collection/Diner%20Dash%202/assets/fonts/mercurius.mvec) (65,569 bytes)

## Original software

- [PlayFirst Playground SDK](https://archive.org/details/PlayFirstPlaygroundSDK) 4.0.22.1 and the beta version 4.9.9.35, for the Mac. By the description of the item they have no development tools; two sample projects are with them

## Related formats

None known.

## Technical specification

From chapter 13 of the maker's guide. Numbers are little-endian. A VALUE is a signed number of 16 bits, divided by 128.

| Size | Contents |
|---|---|
| 4 | `MVC4` |
| 2 | number of glyphs |
| 6 | not used |
| 18 for each glyph | table of glyphs |
| the rest | drawing commands of the glyphs |

An entry in the table of glyphs, as the guide lists it:

| Type | Contents |
|---|---|
| u32 | Unicode number |
| VALUE | smallest x |
| VALUE | largest x |
| VALUE | smallest y |
| VALUE | largest y |
| VALUE | distance to the start of the next glyph |
| u32 | place of the drawing commands, from the start of the file |

The drawing commands:

| Bytes | Command |
|---|---|
| `02 01` | start; must come before the first line or curve. A glyph that draws nothing can do without it |
| `04` x y | move the pen |
| `05` x y | line |
| `06` x1 y1 x2 y2 | quadratic curve to the second point, with the first as control point |
| `08` | end of the glyph |

The coordinates are VALUEs. Outlines are filled by the even-odd rule. There is no table for kerning.

## Open questions and notes

None recorded yet.

## Sources

- Date: the `.mvec` files of Diner Dash 2 in [Diner Dash Collection](https://archive.org/details/diner.-dash.-collection), 17 April 2006
- [Playground SDK Reference Guide](https://archive.org/details/playground-sdk-2pdf), version 5.0.7.1
