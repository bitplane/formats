---
id: huawei-theme
name: "Huawei and Honor Phone Theme"
also_known_as: ["EMUI theme", "hwt", "hnt"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["hwt", "hnt"]
mime_types: []
platforms: ["Android"]
developers: ["Huawei"]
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
needs: ["date", "samples", "documentation"]
---

# Huawei and Honor Phone Theme

A theme for the home screen of Huawei and Honor phones: icons, wallpapers and other pictures in a ZIP archive. Watch faces by Huawei have the same extension.

## How to recognise it

A ZIP archive with an entry `icons` that has no extension and is a ZIP archive itself. An archive with an entry `com.huawei.watchface` is a [watch face](../h/huawei-watchface.md).

## Versions and variants

- `.hwt` is the extension on Huawei phones, `.hnt` on Honor phones.

## What opens it

| Program | What it does |
|---|---|
| [iconapk2hwt](https://github.com/azzhu/iconapk2hwt/blob/691964f3f2544588981212e2adeaa33a1e93ae00/iconapk2hwt.py) (Python) | replaces the icons of a theme by those of an Android icon pack |
| [Huawei-Honor-Theme-Gallery](https://github.com/paowangstudio/Huawei-Honor-Theme-Gallery/blob/2413afb993a3b6376c84a25f7b5c0934cf479e93/theme_preview.py) (Python) | shows the preview pictures of many themes |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- No description by Huawei is among the sources. What is said here comes from the two programs above.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Huawei Watch Face](../h/huawei-watchface.md)
- [MIUI theme](../m/miui-theme.md)

## Technical specification

- The entry `icons` is a ZIP archive with one PNG for each program. The name of the picture is the package name of the program or starts with `icon_`.
- The folder `preview` holds JPEG or PNG pictures. Among their names are `cover`, `preview_widget_0`, `preview_unlock_0` and `preview_icons_0`.

## Open questions and notes

- The other entries of a theme, such as the wallpapers and the lock screen, are not described in the sources.

## Sources

- Date: no source
- [iconapk2hwt](https://github.com/azzhu/iconapk2hwt/blob/691964f3f2544588981212e2adeaa33a1e93ae00/iconapk2hwt.py)
- [Huawei-Honor-Theme-Gallery, theme_preview.py](https://github.com/paowangstudio/Huawei-Honor-Theme-Gallery/blob/2413afb993a3b6376c84a25f7b5c0934cf479e93/theme_preview.py)
