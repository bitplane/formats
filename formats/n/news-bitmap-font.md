---
id: news-bitmap-font
name: "NeWS bitmap font (FB)"
also_known_as: ["X11/NeWS font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fb"]
mime_types: []
platforms: ["SunOS"]
developers: ["Sun"]
first_released: "<=1988"
date_basis: "sourced limit: the manual of NeWS 1.1, 15 January 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "software that opens it"]
---

# NeWS bitmap font (FB)

Dot fonts of NeWS, a window system by Sun, and of the X11/NeWS server that came after it. Each file has one size of a font, with its name and a remark inside. Files with the extension `.fm` have only the widths.

## How to recognise it

No mark was found.

## Versions and variants

Two other files belong to it: `.ff` lists the files of a font family, and `Families.list` lists the families. The manual advises a text file (`.afb`) for moving fonts between different kinds of computers.

## What opens it

| Program | What it does |
|---|---|
| `dumpfont` (NeWS 1.1) | turns vfont files into fonts of NeWS |
| `bldfamily` (NeWS 1.1) | goes through the `.fb` files of a folder and makes the `.ff` file of the family |
| `convertfont` (SunOS) | changes the fonts into BDF, `.afb` and the older vfont, and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NeWS 1.1 Manual](https://archive.org/details/bitsavers_sunNeWSNeW_11008210), Sun, January 1988: its part on font tools shows how to make simple fonts and to convert older ones. It says itself that it is not a complete description of the format
- [SunOS 5.2 manual: convertfont](https://www.typewritten.org/Manual/Sun/SunOS/5.2/man1/convertfont.html) and [bldfamily](https://www.typewritten.org/Manual/Sun/SunOS/5.2/man1/bldfamily.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [F3 font](../f/f3-font.md): outline fonts of the same system

## Technical specification

None found.

## Open questions and notes

None recorded yet.

## Sources

- Date: [NeWS 1.1 Manual](https://archive.org/details/bitsavers_sunNeWSNeW_11008210)
- [SunOS 5.2 manual: convertfont](https://www.typewritten.org/Manual/Sun/SunOS/5.2/man1/convertfont.html)
- [bldfamily](https://www.typewritten.org/Manual/Sun/SunOS/5.2/man1/bldfamily.html)
