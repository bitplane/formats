---
id: litestep-theme
name: "LiteStep Theme"
also_known_as: ["lsz", "OTS theme", "Open Theme Standard"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["lsz"]
mime_types: []
platforms: ["Windows"]
developers: []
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
needs: ["date", "developer", "samples", "documentation"]
---

# LiteStep Theme

A theme for LiteStep, a program that takes the place of the Windows desktop and task bar. It is a ZIP archive with a settings file and the pictures it names.

## How to recognise it

A ZIP archive with a text file `theme.rc`, either at the top level or in one folder.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Theme Agent](https://github.com/Tobbe/themeagent/blob/cbdbf93859ee7ef5d43330da7dd270f7b966f0b2/themeagent/ThemeInstaller.cpp) (C++) | installs themes, reads their names and shows the preview |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The manual of LiteStep](https://github.com/lsdev/LiteStep/blob/2b1c9eeb739d20a6b47cd89bbdd3f3b3144d6a59/docs/manual.txt) describes the settings files.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

- `theme.rc` is a text file with one setting on each line: a name, then its value. `ThemeName`, `ThemeAuthor` and `ThemeVersion` say what it is.
- `OtsMajorVersion` and `OtsMinorVersion` give the version of the Open Theme Standard, a set of rules for the folders of a theme.
- Lines that start with `*NetLoadModule` name program parts that the theme needs.
- `preview.png` or `preview.bmp` beside `theme.rc` is a picture of the whole desktop.
- The other pictures are in the folder that the setting `LSImageFolder` names.
- The colour red 255, green 0, blue 255 counts as transparent. The manual says that some modules need a setting for this.

## Open questions and notes

- The extension `.lsz` comes from a list of formats. The program above doesn't name it in the parts that were read.
- What the drawing settings are depends on the modules, which are separate programs.
- Still to find: the Open Theme Standard

## Sources

- Date: no source
- [Theme Agent, ThemeInstaller.cpp](https://github.com/Tobbe/themeagent/blob/cbdbf93859ee7ef5d43330da7dd270f7b966f0b2/themeagent/ThemeInstaller.cpp)
- [Theme Agent, Theme.cpp](https://github.com/Tobbe/themeagent/blob/cbdbf93859ee7ef5d43330da7dd270f7b966f0b2/themeagent/Theme.cpp)
- [LiteStep, manual](https://github.com/lsdev/LiteStep/blob/2b1c9eeb739d20a6b47cd89bbdd3f3b3144d6a59/docs/manual.txt)
