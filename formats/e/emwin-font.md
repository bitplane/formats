---
id: emwin-font
name: "emWin font (SIF and XBF)"
also_known_as: ["System independent font", "External bitmap font"]
kinds: ["font", "game graphics, sprite or bitmap font"]
extensions: ["sif", "xbf"]
mime_types: []
platforms: ["Windows"]
developers: ["SEGGER"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "MIME type"]
---

# emWin font (SIF and XBF)

Bitmap fonts for the screens of small devices. They belong to emWin, a library by SEGGER that draws menus and pictures on such screens. The program Font Converter makes them from ordinary fonts.

## How to recognise it

By the ending. No first bytes are known.

## Versions and variants

| Kind | What it is |
|---|---|
| SIF | "system independent font": the same data as an emWin font in C source, but binary. The whole file has to be in memory |
| XBF | "external bitmap font": can stay on a memory card or the like; emWin reads only the parts it needs through a function of the device's program |

emWin can also use fonts as C source, TrueType and [BDF](../g/glyph-bitmap-distribution-format.md).

## What opens it

| Program | What it does |
|---|---|
| emWin | the library that draws with these fonts |
| Font Converter | SEGGER's program that makes both kinds; not part of emWin's basic package |

## Documentation

- [emWin fonts](https://kb.segger.com/emWin_Fonts), SEGGER: the kinds of font and how they differ
- [emWin user guide](https://doc.segger.com/UM03001_emWin.html), SEGGER: which styles each kind allows, and how much memory it needs

## Samples

None recorded yet.

## Original software

- [Font Converter, demo version](https://www.segger.com/products/user-interface/emwin/tools/tools-overview/), SEGGER, for Windows: the program that makes these fonts
- [emWin, simulation and trial version](https://www.segger.com/downloads/emwin/), SEGGER

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Not described.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [emWin fonts](https://kb.segger.com/emWin_Fonts)
- [emWin user guide](https://doc.segger.com/UM03001_emWin.html)
- [emWin tools](https://www.segger.com/products/user-interface/emwin/tools/tools-overview/), SEGGER
