---
id: maxthon-2-skin
name: "Maxthon 2 skin"
also_known_as: ["MX2 skin"]
kinds: ["document, catalogue or container"]
extensions: ["ini"]
mime_types: []
platforms: ["Windows"]
developers: ["Maxthon Limited"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the tool SkinWizard"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# Maxthon 2 skin

A skin for version 2 of the web browser Maxthon. A text file names the pictures for the frame of the window and for each button.

## How to recognise it

The file `mskin.ini` with the sections `[General]` and `[Global]`.

## Versions and variants

Lists of file endings name `.m2s` for skins of Maxthon 2 and `.mskin` for those of Maxthon 1. How these are built was not found.

## What opens it

| Program | What it does |
|---|---|
| SkinWizard for Maxthon 2 | writes `mskin.ini` for a folder of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by the makers of the browser was found. This page follows the source code of [SkinWizard](https://sourceforge.net/projects/skinwizard/files/), a tool by others.

## Samples

None recorded yet.

## Original software

Maxthon 2, for Windows.

## Related formats

None known.

## Technical specification

This is what SkinWizard writes. The browser may know more keys.

**`[General]`**

`Name`, `Version`, `Style`, `Author`, `Email`, `Website`, `License` and `Preview`, which is the name of a picture.

**`[Global]`**

| Key | Meaning |
|---|---|
| `BaseTheme` | `Custom`, `System`, `Office2000`, `OfficeXP` or `Office2003` |
| `CustomFrame` | 1 = the skin paints the frame of the window |
| `CustomFrame.Width` | width of the frame |
| `CustomFrame.Style` | `GFill`, `Image` or `3Image` |
| `CustomFrame.Fill.ColorStart`, `CustomFrame.Fill.ColorEnd` | for `GFill`: the two colours of a gradient, as `#` and six hexadecimal digits: red, green, blue |
| `CustomFrame.Fill.Angle` | for `GFill`: 90 = from top to bottom, 0 = from left to right |
| `CustomFrame.Image` | for `Image` and `3Image`: the picture |
| `CustomFrame.Image.StartOffset`, `CustomFrame.Image.EndOffset` | for `3Image`: where the picture is cut into its three parts |
| `CustomFrame.Image.Stretch` | 1 = stretch the picture |
| `CustomFrame.CornerSize`, `CustomFrame.CornerRadius` | corners of the window |
| `AnimateLoading` | picture shown while a page loads |

**`[Icons]` and `[Icons16]`**

The first section holds the large icons and the buttons of the window and the tabs, the second the other small icons. Each icon has several keys that start with its name:

| Key | Meaning |
|---|---|
| the name alone | picture for the normal state |
| `.Hover` | picture under the mouse |
| `.Pressed` | picture when pressed |
| `.Disable` | picture when it can't be used |
| `.DrawBackground` | 1 or 0 |
| `.Offset` | two numbers |
| `.Padding` | four numbers, for large icons |

The numbers are separated by a space.

## Open questions and notes

- SkinWizard doesn't pack the folder.
- It reads the names of the icons from the lists `bigicons.xml` and `smallicons.xml`, which are not in the archive with the source.
- That the two offsets of `3Image` are cuts is taken from their names.
- Still to find: how the files .m2s are packed
- Still to find: list of the names of the icons

## Sources

- [SkinWizard, files on SourceForge (Form1.cs and inifile.cs in the archive with the source)](https://sourceforge.net/projects/skinwizard/files/)
- [SkinWizard, project page](https://sourceforge.net/p/skinwizard/wiki/)
- Developer: [Wikipedia: Maxthon](https://en.wikipedia.org/wiki/Maxthon), which writes the name "Maxthon limited Ltd"; other sources there have "Maxthon International Limited"
