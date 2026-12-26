---
id: nintendo-switch-nxtheme
name: "Nintendo Switch theme (nxtheme)"
also_known_as: ["NXTheme"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["nxtheme"]
mime_types: []
platforms: ["Nintendo Switch"]
developers: ["exelix11"]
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

# Nintendo Switch theme (nxtheme)

A theme for the home menu of a Nintendo Switch, made by users and not by Nintendo. One file changes one screen: it holds a wallpaper, often new icons, and a list of changes to the layout.

## How to recognise it

`Yaz0` at the start, and after unpacking `SARC`; or a ZIP file (`PK`). In both cases with a file `info.json` in it.

## Versions and variants

- SARC archive packed with Yaz0
- ZIP file, from version 5.0 of the installer
- The version of the format is a number in `info.json`; the program read here knows up to 17

## What opens it

| Program | What it does |
|---|---|
| - [SwitchThemeInjector and NXThemes installer](https://github.com/exelix11/SwitchThemeInjector) | makes and installs themes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- SwitchThemeInjector, [PatchTemplate.cs](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/SwitchThemesCommon/Layouts/PatchTemplate.cs) (a description of the format in the remarks, and the list of icons), [NxTheme.cs](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/NxThemeTool/NxTheme.cs), [SwitchThemesCommon.cs](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/SwitchThemesCommon/SwitchThemesCommon.cs) and [Images.cs](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/SwitchThemesCommon/Patching/Images.cs)
- [readme.md](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/readme.md) of the project

## Samples

None recorded yet.

## Original software

- NXThemes installer

## Related formats

- [JPEG](../j/jpeg.md) and [PNG](../p/png.md)
- [PlayStation 3 theme (P3T)](../p/playstation-3-theme.md)

## Technical specification

The files in the archive:

| Name | Content |
| --- | --- |
| `info.json` | description, must be there |
| `image.jpg` or `image.dds` | wallpaper, 1280 × 720. The JPEG must not be progressive, the DDS must be DXT1 |
| `layout.json` | changes to the layout of the screen |
| `common.json` | changes to parts shared by several screens, only for `home`, `user` and `psl` |
| name + `.dds` or `.png` | icons, see below. DDS with DXT1, DXT3, DXT4 or DXT5 |
| `preview.png` | preview, 1280 × 720, no longer used |

A theme has a wallpaper, a `layout.json`, or both.

**`info.json`** is an object with these fields:

| Field | Meaning |
| --- | --- |
| `Version` | version of the format |
| `Target` | the screen, see the next table |
| `Author`, `ThemeName` | maker and name |
| `LayoutInfo` | text on the layout |
| `Id` | identifier, at least 8 characters |

| `Target` | File of the system that is changed |
| --- | --- |
| `home` | `ResidentMenu.szs`, home menu |
| `lock` | `Entrance.szs`, lock screen |
| `apps` | `Flaunch.szs` |
| `set` | `Set.szs` |
| `news` | `Notification.szs` |
| `user` | `MyPage.szs`, user page |
| `psl` | `Psl.szs` |

**Icons:** for `home` the names `album`, `news`, `shop`, `controller`, `settings`, `power`, `nso`, `card` and `share`, 64 × 56 pixels each; for `lock` the name `lock`, 184 × 168 pixels.

## Open questions and notes

- The names that the code gives to `apps`, `set`, `news` and `psl` seem to be shifted by one line, so only the file names are given here.
- The fields of `layout.json` aren't described on this page.
- This rests on the source code of the maker.

## Sources

- Date: no source
- [PatchTemplate.cs](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/SwitchThemesCommon/Layouts/PatchTemplate.cs)
- [NxTheme.cs](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/NxThemeTool/NxTheme.cs)
- [SwitchThemesCommon.cs](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/SwitchThemesCommon/SwitchThemesCommon.cs)
- [Images.cs](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/SwitchThemesCommon/Patching/Images.cs)
- [readme.md](https://github.com/exelix11/SwitchThemeInjector/blob/66ccc56c6370908cbc1b09059122004cbb6ee605/readme.md)
