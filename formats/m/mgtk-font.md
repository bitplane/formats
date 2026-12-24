---
id: mgtk-font
name: "MouseGraphics ToolKit font"
also_known_as: ["MGTK font", "MousePaint font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Apple II"]
developers: ["Apple"]
first_released: "1985"
date_basis: "sourced: about 1985, the year given for the toolkit"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# MouseGraphics ToolKit font

Fonts for windows and menus on the Apple II with a mouse. Apple's MouseGraphics ToolKit drew with them. The paint program MousePaint and the desktops MouseDesk and Apple II DeskTop used the same kind.

## How to recognise it

No fixed mark. The first byte is `00` or `80`, the second mostly `7F`, the third from 1 to 16. On an Apple disk the file type is `07` (FNT).

## Versions and variants

| First byte | What it holds |
|---|---|
| `00` | letters up to 7 pixels wide |
| `80` | letters up to 14 pixels wide |

## What opens it

| Program | What it does |
|---|---|
| Apple II DeskTop | shows them with the accessory `SHOW.FONT.FILE` |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/mgtk.py) (Python) | reads them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Apple II DeskTop: `MGTK.md`](https://github.com/a2stuff/a2d/blob/8a6e35fe452edafe9215b8db70618173c6e74c72/src/mgtk/MGTK.md), a description of the toolkit made from its code, with the font
- [monobit: `mgtk.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/mgtk.py), source of a reader

## Samples

- [Apple II DeskTop: fonts](https://github.com/a2stuff/a2d/blob/8a6e35fe452edafe9215b8db70618173c6e74c72/res/fonts/README.md), from MousePaint, MouseDesk and others

## Original software

None recorded yet.

## Related formats

- [Quark Catalyst font](../q/quark-catalyst-font.md): fonts of another desktop for the same computer

## Technical specification

From both sources.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `00` or `80`, see above |
| 1 | 1 | code of the last character. The first is 0 |
| 2 | 1 | height in rows, 1 to 16 |
| 3 | one for each character | width in pixels, with the space to the next letter |
| | | rows |

**Rows.** Letters are not stored one by one. First comes the top row of all characters, one byte each, then the second row, and so on. In a wide font each row has first the left bytes of all characters and then the right bytes.

A byte has 7 pixels. The lowest bit is the left one, and the highest bit is not used. This is the order of the Apple II's screen.

## Open questions and notes

None recorded yet.

## Sources

- [Apple II DeskTop: `MGTK.md`](https://github.com/a2stuff/a2d/blob/8a6e35fe452edafe9215b8db70618173c6e74c72/src/mgtk/MGTK.md)
- [monobit: `mgtk.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/mgtk.py)
