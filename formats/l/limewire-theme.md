---
id: limewire-theme
name: "LimeWire theme pack"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["lwtp"]
mime_types: []
platforms: ["Windows", "Mac OS X", "Linux"]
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
needs: ["samples", "developer", "date", "versions"]
---

# LimeWire theme pack

A theme for the file-sharing program LimeWire. It is a ZIP archive with pictures for buttons and icons and a text file with colours and fonts.

## How to recognise it

A ZIP archive with a file `theme.txt` in it. That file has lines such as `PRIMARY1_COLOR=#6699CC`.

## Versions and variants

`theme.txt` can hold `THEME_VERSION`. This version of the program wants at least 2, and goes back to its standard theme if the number is lower or missing.

## What opens it

| Program | What it does |
|---|---|
| LimeWire 4 (Java) | uses the themes |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by the maker was found. The page follows the program's own source: [ThemeFileHandler.java](https://github.com/zootella/learning/blob/582734ff7f573b21252af886a42bff3d3d99c629/gui/com/limegroup/gnutella/gui/themes/ThemeFileHandler.java), [ThemeSettings.java](https://github.com/zootella/learning/blob/582734ff7f573b21252af886a42bff3d3d99c629/gui/com/limegroup/gnutella/gui/themes/ThemeSettings.java), [ResourceManager.java](https://github.com/zootella/learning/blob/582734ff7f573b21252af886a42bff3d3d99c629/gui/com/limegroup/gnutella/gui/ResourceManager.java) and [ColorSetting.java](https://github.com/zootella/learning/blob/582734ff7f573b21252af886a42bff3d3d99c629/core/com/limegroup/gnutella/settings/ColorSetting.java).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The program unpacks the archive into a folder of the same name inside `themes`, in the user's settings.

| File | Contents |
|---|---|
| `theme.txt` | settings, one `name=value` in each line |
| `splash.png` | the picture shown while the program starts |
| other pictures | named as in the program |

A picture is looked for under its exact name, then with `.png`, then with `.gif`. If there is none, the program takes its own picture.

**Settings**

| Setting | Meaning |
|---|---|
| `PRIMARY1_COLOR` to `PRIMARY3_COLOR`, `SECONDARY1_COLOR` to `SECONDARY3_COLOR` | the main colours of the Java interface |
| `WINDOW1_COLOR` to `WINDOW12_COLOR` | colours of parts of the window |
| names starting with `CONTROL_TEXT_`, `SYSTEM_TEXT_`, `USER_TEXT_`, `MENU_TEXT_`, `WINDOW_TITLE_`, `SUB_TEXT_`, each with `FONT_NAME`, `FONT_STYLE`, `FONT_SIZE` | fonts |
| `THEME_VERSION` | version of the theme |

There are more colours, for tables and for the search results.

A colour is a `#` and six hexadecimal digits: red, green, blue. A colour that can't be read gets its standard value.

## Open questions and notes

- The standard themes come inside a file `themes.jar` of the program.
- Only the code of one version was read. Other versions of LimeWire may differ.

## Sources

- Date: no source
- [ThemeFileHandler.java](https://github.com/zootella/learning/blob/582734ff7f573b21252af886a42bff3d3d99c629/gui/com/limegroup/gnutella/gui/themes/ThemeFileHandler.java)
- [ThemeSettings.java](https://github.com/zootella/learning/blob/582734ff7f573b21252af886a42bff3d3d99c629/gui/com/limegroup/gnutella/gui/themes/ThemeSettings.java)
- [ResourceManager.java](https://github.com/zootella/learning/blob/582734ff7f573b21252af886a42bff3d3d99c629/gui/com/limegroup/gnutella/gui/ResourceManager.java)
- [ColorSetting.java](https://github.com/zootella/learning/blob/582734ff7f573b21252af886a42bff3d3d99c629/core/com/limegroup/gnutella/settings/ColorSetting.java)
