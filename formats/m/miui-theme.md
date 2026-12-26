---
id: miui-theme
name: "MIUI theme"
also_known_as: ["HyperOS theme", "MTZ"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["mtz"]
mime_types: []
platforms: ["Android"]
developers: ["Xiaomi"]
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

# MIUI theme

The look of a Xiaomi phone: wallpapers, icons, lock screen, clock and the colours of the system's own apps. It is a ZIP archive whose parts are often ZIP archives again, without an extension.

## How to recognise it

A ZIP archive with a file `description.xml`. Its root element is `MIUI-Theme`, in newer themes `theme`.

## Versions and variants

The entry `uiVersion` says for which system a theme is made. According to Mi Theme Studio 17 stands for HyperOS 3 and 15 for HyperOS 1 and 2.

## What opens it

| Program | What it does |
|---|---|
| MIUI Theme Editor | the maker's own program |
| [mtz-extractor](https://github.com/ryshaal/mtz-extractor/blob/766d1adfbfcd7fc9b68353c4ff72a95fdc198843/src/core/extractor.py) (Python) | unpacks a theme with the archives in it, and packs it again |
| [Mi Theme Studio](https://github.com/JMJAJ/mi-theme-studio/blob/79fd156fcd1ec5d43683fe4e105b0a3e70d28326/src-tauri/src/package/archive.rs) (Rust) | opens, changes and writes themes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Xiaomi, [guide for theme designers](https://in.zhuti.designer.intl.xiaomi.com/tutorial/guide)

## Samples

None recorded yet.

## Original software

- MIUI Theme Editor

## Related formats

- [PNG](../p/png.md)

## Technical specification

**In the outer archive**

| Name | Contents |
|---|---|
| `description.xml` | title, designer, author, version, `uiVersion` and more |
| `wallpaper` | wallpapers |
| `icons` | icons of the home screen |
| `lockscreen` | lock screen |
| `clock_2x4` | clock of the home screen |
| `miwallpaper` | changing wallpapers |
| `com.miui.home`, `com.android.contacts`, `com.android.mms`, `com.android.settings`, `com.android.systemui` | pictures and colours for one app each |
| `framework-res`, `framework-miui-res` | the same for Android and MIUI themselves |

- The list is Xiaomi's own and not complete; other apps can have a part under their package name.
- `icons`, `lockscreen`, the parts for apps and others are ZIP archives without an extension. `wallpaper` is an ordinary folder.
- Pictures that stretch are Android's nine-patch PNG files. In finished themes the lines for stretching have become a PNG block named `npTc`.

## Open questions and notes

- Moving lock screens are written in XML, in a language that Xiaomi calls MAML. It is not described here.

## Sources

- Date: no source
- [Xiaomi, Guide](https://in.zhuti.designer.intl.xiaomi.com/tutorial/guide)
- [mtz-extractor, extractor.py](https://github.com/ryshaal/mtz-extractor/blob/766d1adfbfcd7fc9b68353c4ff72a95fdc198843/src/core/extractor.py)
- [Mi Theme Studio, archive.rs](https://github.com/JMJAJ/mi-theme-studio/blob/79fd156fcd1ec5d43683fe4e105b0a3e70d28326/src-tauri/src/package/archive.rs)
- [Mi Theme Studio, metadata.rs](https://github.com/JMJAJ/mi-theme-studio/blob/79fd156fcd1ec5d43683fe4e105b0a3e70d28326/src-tauri/src/package/metadata.rs)
- [Mi Theme Studio, ninepatch.rs](https://github.com/JMJAJ/mi-theme-studio/blob/79fd156fcd1ec5d43683fe4e105b0a3e70d28326/src-tauri/src/package/ninepatch.rs)
