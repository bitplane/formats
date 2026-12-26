---
id: dec-drcs-font
name: "DEC soft font (DRCS)"
also_known_as: ["DECDLD", "Dynamically Redefinable Character Set"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DEC VT terminals"]
developers: ["Digital Equipment Corporation"]
first_released: "1983"
date_basis: "sourced limit: the year of the first terminals with it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DEC soft font (DRCS)

Characters that a computer sends to a DEC terminal such as the VT220 or VT320, to use in place of the built-in ones. The file is a control sequence: printing it to the terminal loads the font. The pixels are written as text in the same way as in [Sixel pictures](../s/sixel.md).

## How to recognise it

The file begins with the byte `90`, or with `1B 50` (Escape, `P`). Numbers with semicolons follow, and then `{`. A Sixel picture has `q` there.

## Versions and variants

| Terminal | Cell for 80 columns | Cell for 132 columns | Source |
|---|---|---|---|
| VT320 | 15 × 12 | 9 × 12 | [vt100.net](https://vt100.net/dec/vt320/soft_characters) |
| VT420 | 16 rows high | | as above |
| VT510 | 10 wide | 6 wide | [VT510 manual](https://vt100.net/docs/vt510-rm/DECDLD) |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/dec.py) (Python) | reads and writes these fonts |

A terminal of the right kind loads the font when it gets the file.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VT510 manual: DECDLD](https://vt100.net/docs/vt510-rm/DECDLD), by the maker
- [Paul Flo Williams: VT320 Soft Character Sets](https://vt100.net/dec/vt320/soft_characters), with an example
- [monobit: `dec.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/dec.py), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sixel](../s/sixel.md): pictures for the same terminals

## Technical specification

From the VT510 manual and the page on the VT320.

`DCS Pfn ; Pcn ; Pe ; Pcmw ; Pss ; Pt ; Pcmh ; Pcss { name glyph ; glyph ; … ST`

`DCS` is the byte `90` or `1B 50`. `ST` is the byte `9C` or `1B 5C`. The rest is ASCII text. The spaces above are not in the file.

| Number | Meaning |
|---|---|
| Pfn | which font memory to load |
| Pcn | place of the first character. 0 is `20` hex, 1 is `21` and so on, up to 95. In a set of 94, a 0 means the same as 1 on the VT320 |
| Pe | what to clear first: 0 this font, 1 only the characters that are loaded, 2 all kinds of the font |
| Pcmw | width of the cell. 0 is the normal width of the terminal. 2, 3 and 4 mean 5 × 10, 6 × 10 and 7 × 10 pixels, for the VT220. 5 or more is the width |
| Pss | screen: 0 or 1 for 80 columns, 2 for 132. On later terminals add 10 for 36 lines or 20 for 48 lines, counting from 1 |
| Pt | 0 or 1 text: the terminal places the character in the cell. 2: the font fills the whole cell |
| Pcmh | height of the cell. 0 is the normal height. Not used if Pcmw is 2 to 4 |
| Pcss | 0 for a set of 94 characters, 1 for 96 |

**Name.** Up to two characters from `20` to `2F`, then one from `30` to `7E`. A program uses it to choose the font. The manual advises a space and `@`.

**Glyphs.** A semicolon stands between two characters. A character is cut into bands of 6 rows, with `/` between the bands, from the top. In a band there is one letter for each column, from the left. Its ASCII code less 63 (`?`) is a number of six bits. The lowest bit is the highest pixel, and 1 is ink.

## Open questions and notes

- Made for: DEC VT200, VT300, VT400 and VT500 terminals

## Sources

- [VT510 manual: DECDLD](https://vt100.net/docs/vt510-rm/DECDLD)
- [Paul Flo Williams: VT320 Soft Character Sets](https://vt100.net/dec/vt320/soft_characters)
- [monobit: `dec.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/dec.py)
