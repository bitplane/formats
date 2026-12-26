---
id: kvirc-theme
name: "KVIrc theme package"
also_known_as: ["KVPF"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["kvt", "kvc"]
mime_types: []
platforms: ["Windows", "Linux", "Macintosh"]
developers: ["The KVIrc team"]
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

# KVIrc theme package

The look of KVIrc, an open program for chatting over IRC: colours, fonts, backgrounds and small pictures. A package can hold several themes. The same container also carries add-ons of the program.

## How to recognise it

The file starts with `KVPF`, then the number 1 in four bytes, low byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [KVIrc](https://github.com/kvirc/KVIrc/blob/981894365f054f4039e55ba1e1e981f470884d52/src/modules/theme/ThemeFunctions.cpp) | writes and installs the packages |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- KVIrc, [layout of the package in the source](https://github.com/kvirc/KVIrc/blob/981894365f054f4039e55ba1e1e981f470884d52/src/kvilib/file/KviPackageIOEngine.cpp)

## Samples

None recorded yet.

## Original software

- KVIrc

## Related formats

- [PNG](../p/png.md)

## Technical specification

All numbers have the low byte first, texts are UTF-8 with their length in bytes in front (four bytes).

| Place | Size | Meaning |
|---|---|---|
| 0 | 4 | `KVPF` |
| 4 | 4 | version, 1 |
| 8 | 4 | flags, 0 |
| 12 | 4 | number of information fields |
| 16 | – | information fields, then data fields to the end of the file |

**Information field:** name (text), kind (4 bytes), length of the value (4), value. Kind 1 is a text, kind 2 is a block of bytes.

**Data field:** kind (4 bytes, 1 is a file), length of the field (4), then for a file: flags (4), path with folders (text), size of the data (4) and the data. If bit 0 of the flags is set, the data are packed with zlib. The program packs files of more than 64 bytes.

**Fields of a theme package**

- `PackageType` is `ThemePack`. `ThemePackVersion`, `Name`, `Version`, `Author`, `Description`, `Date` and `Application` tell about the package.
- `Image` is a PNG for the package.
- `ThemeCount` is the number of themes. For each there are fields that start with `Theme` and its number: name, version, description, date, folder, author, application, version of the theme engine and a PNG screenshot.

**Files of a theme**

- `themeinfo.kvc` is a settings file with the section `ThemeInfo` (name, version, author, description, date, engine version).
- `themedata.kvc` holds the settings themselves in the section `ThemeData`.
- `screenshot.png`, `screenshot_medium.png` and `screenshot_small.png` show the theme. The pictures that the theme uses lie beside them.

## Open questions and notes

- All sources come from the program itself. No other reader was found on GitHub by name.

## Sources

- Date: no source
- [KVIrc, KviPackageIOEngine.cpp](https://github.com/kvirc/KVIrc/blob/981894365f054f4039e55ba1e1e981f470884d52/src/kvilib/file/KviPackageIOEngine.cpp)
- [KVIrc, KviPackageWriter.cpp](https://github.com/kvirc/KVIrc/blob/981894365f054f4039e55ba1e1e981f470884d52/src/kvilib/file/KviPackageWriter.cpp)
- [KVIrc, KviPackageReader.cpp](https://github.com/kvirc/KVIrc/blob/981894365f054f4039e55ba1e1e981f470884d52/src/kvilib/file/KviPackageReader.cpp)
- [KVIrc, KviTheme.cpp](https://github.com/kvirc/KVIrc/blob/981894365f054f4039e55ba1e1e981f470884d52/src/kvirc/kernel/KviTheme.cpp)
- [KVIrc, ThemeFunctions.cpp](https://github.com/kvirc/KVIrc/blob/981894365f054f4039e55ba1e1e981f470884d52/src/modules/theme/ThemeFunctions.cpp)
