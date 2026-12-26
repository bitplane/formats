---
id: cursorxp-theme
name: "CursorXP theme"
also_known_as: ["Stardock CursorXP theme"]
kinds: ["icon or cursor", "animation", "document, catalogue or container"]
extensions: ["CurXPTheme"]
mime_types: []
platforms: ["Windows"]
developers: ["Stardock"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# CursorXP theme

A set of mouse pointers for CursorXP, the forerunner of CursorFX. It is a ZIP archive with one PNG strip for each pointer and a text file that tells how they move.

## How to recognise it

A ZIP archive with a file `Scheme.ini`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [sd2xc](https://github.com/ewindisch/sd2xc/blob/a083a97739fe4b87f577261733ee2c552d1081db/sd2xc.pl) (Perl) | turns the pointers into Xcursor files for Linux |
| [xcursor-converter](https://github.com/sahwar/xcursor-converter/tree/30a10efa8615aec00b4db8b4e1290f5552b35cc9) (Perl) | does the same and also takes CursorFX themes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- There is no description by Stardock among the sources of this page. The layout is taken from [sd2xc](https://github.com/ewindisch/sd2xc/blob/a083a97739fe4b87f577261733ee2c552d1081db/sd2xc.pl) and [xcursor-converter](https://github.com/sahwar/xcursor-converter/tree/30a10efa8615aec00b4db8b4e1290f5552b35cc9).

## Samples

None recorded yet.

## Original software

- CursorXP

## Related formats

- [CursorFX theme](../c/cursorfx-theme.md)
- [PNG](../p/png.md)

## Technical specification

- `Scheme.ini` has one section for each pointer. The names are `Arrow`, `Help`, `AppStarting`, `Wait`, `Cross`, `IBeam`, `Handwriting`, `NO`, `SizeNS`, `SizeWE`, `SizeNWSE`, `SizeNESW`, `SizeAll`, `UpArrow` and `Hand`.
- The picture of a pointer is the PNG file with the same name, for instance `Arrow.png`.

| Entry | Meaning |
|---|---|
| `Frames` | number of pictures, side by side in the PNG |
| `Interval` | time between them |
| `Hot spot x`, `Hot spot y` | the point that clicks |

Each frame is as wide as the PNG divided by the number of frames.

## Open questions and notes

- The tools don't care about capital letters in the names, because themes differ in this.

## Sources

- Date: no source
- [sd2xc, sd2xc.pl](https://github.com/ewindisch/sd2xc/blob/a083a97739fe4b87f577261733ee2c552d1081db/sd2xc.pl)
- [xcursor-converter](https://github.com/sahwar/xcursor-converter/tree/30a10efa8615aec00b4db8b4e1290f5552b35cc9)
