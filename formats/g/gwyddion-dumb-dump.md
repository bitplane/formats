---
id: gwyddion-dumb-dump
name: "Gwyddion dumb dump"
also_known_as: ["Dumb dump data"]
kinds: ["scientific or geospatial"]
extensions: ["dump"]
mime_types: []
platforms: []
developers: []
first_released: "<=2011"
date_basis: "sourced limit: Gwyddion's news list names it among the formats of version 2.25"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Gwyddion dumb dump

A plain dump of the pictures inside a Gwyddion file, with text lines for the settings and raw numbers for the pixels. It serves to pass data between Gwyddion and small helper programs.

## How to recognise it

The file starts with the text `/0/data/`. The extension is `.dump`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dumbfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/dumbfile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

- [Gwyddion](https://gwyddion.net/download.php), Windows and source code, the makers' downloads; version 2.72 in December 2026, older ones too

It was not opened for this page.

## Related formats

- [Gwyddion native data (GWY)](../g/gwyddion-gwy.md): the format that the data comes from
- [Gwyddion Simple Field (GSF)](../g/gwyddion-simple-field.md): another simple format of the same program

## Technical specification

From Gwyddion's source. No second reader was found.

The file is a row of text lines with a name, `=` and a value. For picture number N:

| Name | Contents |
|---|---|
| `/N/data/xres`, `/N/data/yres` | width and height in pixels |
| `/N/data/xreal`, `/N/data/yreal` | width and height in real units |
| `/N/data/unit-xy`, `/N/data/unit-z` | units |
| `/N/data/title` | title |
| `/N/data` | the pixels: after the `=` comes `[` and the end of the line, then one more `[`, then the values as 64-bit floating point numbers, little-endian, and last `]]` and the end of the line |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [dumbfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/dumbfile.c)
