---
id: sony-ericsson-theme
name: "Sony Ericsson theme"
also_known_as: ["THM"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["thm"]
mime_types: []
platforms: ["Sony Ericsson phones"]
developers: ["Sony Ericsson"]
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

# Sony Ericsson theme

The look of the menus of many Sony Ericsson phones. It is a plain tar archive with one XML file and the pictures it names.

## How to recognise it

A tar archive with an XML file whose root element is `Sony_Ericsson_theme`.

## Versions and variants

The attribute `version` of the root element belongs to a family of phones. Most of the table comes from a list by a collector of themes; 1.0, 3.1 and 3.2 come from the other two sources:

| Version | Phones, for example |
|---|---|
| 1.0 | T68i, T300, T310, T230 |
| 2.0 | T610, T630, J210i |
| 3.0 | K500i, K700i, S700i |
| 3.1, 3.2 | V800 |
| 4.0, 4.1 | K600i, K750i, V600, K310i |
| 4.5 | K550i, K610i, K790i, K800i, T650i |
| 4.6 | K630i, K660i, K850i |
| 4.7 | C902, C905, T700 |
| 4.8 | C903, C510, Jalou |
| 4.9 | Aino, Elm, Hazel |

The P900, P910 and P990 have a theme of another kind, [UIQ](../u/uiq-theme.md).

## What opens it

| Program | What it does |
|---|---|
| [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/THMFile.cpp) (C++) | reads the description and takes out pictures and the ring tone |
| Any program for tar archives | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tao of Mac, [SonyEricsson theme files](https://taoofmac.com/space/com/sonyericsson/theme_files)

## Samples

None recorded yet.

## Original software

- Sony Ericsson Theme Creator, for Windows and Mac OS X

## Related formats

- [JPEG](../j/jpeg.md)
- [PNG](../p/png.md)
- [GIF](../g/gif.md)

## Technical specification

- In versions 1.0 and 2.0 some names are different: `Desktop_background_image`, `Wallpaper_image` and `General_background_image` stand for the later `Desktop_image`, `Standby_image` and `Background_image`.
- `Author_firstname`, `Author_lastname`, `Author_organisation` and `Author_email` have their text in the attribute `value`.
- The archive is not packed. If it holds several XML files, the phone takes the first.
- Each part of the screen is an element. The attribute `Color` gives a colour as `0xrrggbb`, `Source` names a picture in the archive.

| Element | Part |
|---|---|
| `Background`, `Background_image` | behind the menus |
| `Desktop_image` | the menu with the icons |
| `Standby_image` | screen at rest |
| `Popup_…` | small windows |
| `Tab_…` | tabs |
| `Title_image` | head line |
| `Softkeys_image` | names of the keys at the bottom |

- Pictures are JPEG or PNG, for the screen at rest also GIF. The Z1010 and the V800 take PNG with 32 bits.
- Sizes depend on the phone. On the V800 the screen at rest is 176 by 182 pixels, the line with the keys 176 by 22, the second display 80 by 101.
- From version 3.2 there is an element for the ring tone, `Ring_signal`.

## Open questions and notes

- The description used here ends with version 4.0, the program retroTheme with 4.5. Later versions can hold Flash menus, according to the list of phones; how they are stored was not found.

## Sources

- Date: no source
- [Tao of Mac, SonyEricsson/Theme Files](https://taoofmac.com/space/com/sonyericsson/theme_files)
- [retroTheme, THMFile.cpp](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/THMFile.cpp)
- [SE Themes, model reference](https://github.com/Beamizh/se-themes/blob/660850330fbed28635ceb17fb4121707ca4503d2/model-reference.html)
