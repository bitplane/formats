---
id: rainmeter-skin
name: "Rainmeter skin package"
also_known_as: ["rmskin"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["rmskin"]
mime_types: []
platforms: ["Windows"]
developers: ["The Rainmeter team"]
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

# Rainmeter skin package

A package that installs skins for Rainmeter, a program that puts small displays such as clocks and gauges on the Windows desktop. It is a ZIP archive with settings, pictures and sometimes plug-ins, and 16 extra bytes at the end.

## How to recognise it

The file starts like a ZIP archive and ends with `RMSKIN` and a zero byte.

## Versions and variants

The older form was a plain ZIP archive with `Rainstaller.cfg` and `Rainstaller.bmp` and without the extra bytes. The installer still takes it.

## What opens it

| Program | What it does |
|---|---|
| [Rainmeter](https://github.com/rainmeter/rainmeter/blob/35c3c1be5930b5d8daa49cfdf64ced3c17953a40/Library/DialogInstall.cpp) | makes and installs the packages |
| [rmskin-action](https://github.com/2bndy5/rmskin-action/blob/4fe0f687e2366c5901f32f323a1ce2f9341aa48e/src/file_utils/zip.rs) (Rust) | makes them without Windows |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Rainmeter, [reader](https://github.com/rainmeter/rainmeter/blob/35c3c1be5930b5d8daa49cfdf64ced3c17953a40/Library/DialogInstall.cpp) and [writer](https://github.com/rainmeter/rainmeter/blob/35c3c1be5930b5d8daa49cfdf64ced3c17953a40/Library/DialogPackage.cpp) in the source of the program

## Samples

None recorded yet.

## Original software

- Rainmeter

## Related formats

- [BMP](../b/bmp.md)

## Technical specification

**The last 16 bytes**

| Size | Meaning |
|---|---|
| 8 | size of the ZIP archive before them, low byte first |
| 1 | flags; one of them says that old skins are not to be saved first |
| 7 | `RMSKIN` and a zero byte |

**In the archive**

| Name | Meaning |
|---|---|
| `RMSKIN.ini` | section `rmskin` with `Name`, `Author`, `Version`, `LoadType`, `Load`, `MergeSkins`, `VariableFiles` and `MinimumRainmeter` |
| `RMSKIN.bmp` | picture for the head of the installer, 400 by 60 pixels; may be missing |
| `Skins\` | one folder for each skin, with `.ini` files, pictures and fonts |
| `Layouts\` | arrangements of skins, each with a `Rainmeter.ini` |
| `Plugins\32bit\`, `Plugins\64bit\` | plug-ins |

The older form has `Themes\` in place of `Layouts\` and a folder `Fonts\`.

## Open questions and notes

- The rules for the `.ini` files of a skin are in the handbook of Rainmeter, which lets no automatic reader in. They are not described here.

## Sources

- Date: no source
- [Rainmeter, DialogInstall.cpp](https://github.com/rainmeter/rainmeter/blob/35c3c1be5930b5d8daa49cfdf64ced3c17953a40/Library/DialogInstall.cpp)
- [Rainmeter, DialogInstall.h](https://github.com/rainmeter/rainmeter/blob/35c3c1be5930b5d8daa49cfdf64ced3c17953a40/Library/DialogInstall.h)
- [Rainmeter, DialogPackage.cpp](https://github.com/rainmeter/rainmeter/blob/35c3c1be5930b5d8daa49cfdf64ced3c17953a40/Library/DialogPackage.cpp)
- [rmskin-action, zip.rs](https://github.com/2bndy5/rmskin-action/blob/4fe0f687e2366c5901f32f323a1ce2f9341aa48e/src/file_utils/zip.rs)
