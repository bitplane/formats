---
id: avro-keyboard-skin
name: "Avro Keyboard skin"
also_known_as: ["AvroSkin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["avroskin"]
mime_types: []
platforms: ["Windows"]
developers: ["OmicronLab"]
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

# Avro Keyboard skin

The look of the bar of Avro Keyboard, a program for writing Bangla on Windows. An XML file holds a picture for each state of each button.

## How to recognise it

An XML file in UTF-8 with the root element `Skin`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Avro Keyboard](https://github.com/mugli/Avro-Keyboard/blob/6766d27fd2c7b41d0ce77fe872f90d2f6348c3b1/Keyboard%20and%20Spell%20checker/Units/SkinLoader.pas) | loads and installs skins |
| Skin Designer, part of [the same source](https://github.com/mugli/Avro-Keyboard/blob/6766d27fd2c7b41d0ce77fe872f90d2f6348c3b1/Skin%20Designer/ufrmSkinCreator.pas) | makes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The layout is given by the source of the [Skin Designer](https://github.com/mugli/Avro-Keyboard/blob/6766d27fd2c7b41d0ce77fe872f90d2f6348c3b1/Skin%20Designer/ufrmSkinCreator.pas), which writes the file, and of the [loader](https://github.com/mugli/Avro-Keyboard/blob/6766d27fd2c7b41d0ce77fe872f90d2f6348c3b1/Keyboard%20and%20Spell%20checker/Units/SkinLoader.pas)

## Samples

None recorded yet.

## Original software

- Avro Keyboard
- Skin Designer

## Related formats

- [BMP](../b/bmp.md)

## Technical specification

All elements lie directly under `Skin`.

| Element | Meaning |
|---|---|
| `AvroKeyboardVersion` | version of the format; the loader wants 5 |
| `SkinName`, `SkinVersion`, `DesignerName`, `DesignerComment` | about the skin |
| `Preview` | picture that shows the skin |
| `TopBarMain`, `TopBarHeight`, `TopBarWidth` | background of the bar and its size |
| `…Added` | 1 if the button is there, 0 if not |
| `…Normal`, `…Over`, `…Down` | pictures of a button: at rest, under the mouse, pressed |
| `…Left`, `…Top`, `…Width`, `…Height` | place and size of the button |

- The buttons are `AvroIcon`, `KeyboardMode`, `KeyboardLayout`, `LayoutViewer`, `AvroMouse`, `Tools`, `Web`, `Help` and `Exit`. `KeyboardMode` has two sets of pictures, `KeyboardModeEnglish…` and `KeyboardModeBangla…`.
- A picture is a whole file written in Base64. The designer copies it unchanged; the loader reads the parts of the bar as Windows bitmaps.

## Open questions and notes

- Both sources come from the maker. No reader by others was found.

## Sources

- Date: no source
- [Avro Keyboard, ufrmSkinCreator.pas](https://github.com/mugli/Avro-Keyboard/blob/6766d27fd2c7b41d0ce77fe872f90d2f6348c3b1/Skin%20Designer/ufrmSkinCreator.pas)
- [Avro Keyboard, SkinLoader.pas](https://github.com/mugli/Avro-Keyboard/blob/6766d27fd2c7b41d0ce77fe872f90d2f6348c3b1/Keyboard%20and%20Spell%20checker/Units/SkinLoader.pas)
