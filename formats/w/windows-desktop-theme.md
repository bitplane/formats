---
id: windows-desktop-theme
name: "Windows desktop theme"
also_known_as: ["Theme pack"]
kinds: ["document, catalogue or container"]
extensions: ["theme", "themepack", "deskthemepack"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software; open tool"
status: researched
needs: ["date", "description of deskthemepack", "samples"]
---

# Windows desktop theme

The look of the Windows desktop: background picture or slide show, desktop icons, mouse pointers, colours, sounds and screen saver. A `.theme` file only says where these files are. A `.themepack`, new with Windows 7, holds the files as well.

## How to recognise it

A `.theme` file is an INI text file. It has the section `[MasterThemeSelector]` with the line `MTSM=DABJDKT`. A `.themepack` is a CAB archive with a `.theme` file inside.

## Versions and variants

| Ending | Content |
|---|---|
| `.theme` | Text with settings and paths |
| `.themepack` | CAB archive with the theme and its pictures, icons, pointers and sounds. Windows 7 and later |
| `.deskthemepack` | A later ending, listed for Windows 8 to 10. Microsoft's page doesn't mention it |

## What opens it

| Program | What it does |
|---|---|
| Windows | Uses it. The settings can be saved as a theme in the Control Panel |
| Any program that unpacks CAB files | Takes the files out of a `.themepack` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Theme File Format](https://learn.microsoft.com/en-us/windows/win32/controls/themesfileformat-overview) by Microsoft

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ICO](../i/ico.md), [Windows Animated Cursor](../w/windows-animated-cursor.md): formats of the icons and pointers.
- [Windows visual style (MSSTYLES)](../w/windows-visual-style.md): the pictures of windows and buttons
- [Pocket PC Theme](../p/pocket-pc-theme.md)

## Technical specification

| Section | Content |
|---|---|
| `[Theme]` | `DisplayName`, the name. `BrandImage`, a logo as PNG, shown at 80×240 pixels (Windows 7) |
| `[CLSID\{…}\DefaultIcon]` | Icon for the computer, documents, network or recycle bin: an ICO file, or a program or DLL file with the number of the icon |
| `[Control Panel\Colors]` | Colours of windows, menus and buttons, each as red, green and blue in decimal |
| `[Control Panel\Cursors]` | A `.cur` or `.ani` file for each mouse pointer |
| `[Control Panel\Desktop]` | Must be there. `Wallpaper` is the background as BMP, GIF, JPEG, PNG or TIFF |
| `[Slideshow]` | Several backgrounds, from a folder or an RSS feed, and the time between them in milliseconds (Windows 7) |
| `[Metrics]` | Sizes and fonts of window parts. The bytes of two Windows structures are written as decimal numbers |
| `[VisualStyles]` | Must be there. The `.msstyles` file that draws the windows; may be left empty |
| `[AppEvents\…]` and `[Sounds]` | WAV files for events, or the name of a sound scheme |
| `[boot]` | The screen saver |
| `[MasterThemeSelector]` | Must be there. The mark of a valid theme |

How the background is placed depends on two settings:

| `TileWallpaper` | `WallpaperStyle` | Background |
|---|---|---|
| 0 | 0 | In the centre |
| 1 | 0 | Repeated |
| 0 | 2 | Stretched to the screen |
| 0 | 6 | As large as fits, same shape (Windows 7) |
| 0 | 10 | Fills the screen, same shape, edges cut off (Windows 7) |

In a `.themepack` the sounds should lie at the top level of the archive. The theme then names them without a path.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Theme File Format](https://learn.microsoft.com/en-us/windows/win32/controls/themesfileformat-overview)
