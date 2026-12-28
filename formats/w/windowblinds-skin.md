---
id: windowblinds-skin
name: "WindowBlinds skin (UIS)"
also_known_as: ["User Interface Specification", "UIS1", "UIS2"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["uis", "wba"]
mime_types: []
platforms: ["Windows"]
developers: ["Stardock"]
first_released: "<=2002"
date_basis: "sourced limit: the year on the maker's tutorial"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification"]
---

# WindowBlinds skin (UIS)

A skin for WindowBlinds, a program that draws the windows of Microsoft Windows in another style. A skin is a folder with bitmaps and a text file ending in `.uis`, which says which picture is used where.

## How to recognise it

A `.uis` file is a text file with section names in square brackets, such as `[TitlebarSkin]`, `[Borders]`, `[Caption]` and `[Button0]`. Comments start with a semicolon.

## Versions and variants

- **UIS1** is the basic kind. The maker describes it as faster to draw.
- **UIS2** is the advanced kind. Title bars and borders can have any size, and the frame can have shadows and see-through parts.
- Skins can also have *per-pixel* frames, with an alpha channel. SkinStudio imports PNG files for them.

A `.wba` file is a ZIP archive with one skin in it. This comes from 23 skins of the Customization Museum (see Samples): each has exactly one `.uis` file and between 163 and 649 files in all. The pictures are BMP and TGA in all 23, and nearly all have PNG and AVI files too. Nine have [`.nwa` animations](../w/windowblinds-animation.md).

## What opens it

| Program | What it does |
|---|---|
| WindowBlinds, from Stardock | uses the skins |
| SkinStudio, from Stardock | makes and changes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The UIS1 Tutorial](https://www.stardock.com/products/windowblinds/skinning/uis1tutorial.html), by the maker, builds a small skin step by step. It carries a notice that other programs may use the skin language only with a licence from Stardock.
- [Changing title bars and borders](https://archive.stardock.com/products/skinstudio/help/changing_titlebars_and_borders.htm), a page of the help of SkinStudio.
- [How do I make skins for WindowBlinds?](https://stardock.atlassian.net/wiki/spaces/SHC/pages/1326186552/How+do+I+make+skins+for+WindowBlinds), a short answer by the maker.

## Samples

- [windowblinds-modern](https://github.com/YellowAfterlife/windowblinds-modern), a skin with two styles that needs WindowBlinds. Not opened, except for its description.
- [Skins for WindowBlinds](https://archive.org/details/customization-museum-wincustomize-windowblinds), saved from WinCustomize by the Customization Museum. The item has a list of the skins, and they can be fetched one by one
- [Skins for WindowBlinds, second list](https://archive.org/details/customization-museum-wincustomize-windowblinds_textures), from the same collection: 76 `.wba` files in three ZIP files. They were not opened

## Original software

- [WindowBlinds 0.97](https://archive.org/details/wblnd97a_zip) (1999) for Windows. The package was not unpacked for this page.
- [WindowBlinds 4](https://archive.org/details/tucows_280082_WindowBlinds) (2004), the free version for Windows 2000 and XP. The package was not unpacked for this page.
- [WindowBlinds 1.3](https://archive.org/details/wblind13) and [WindowBlinds 3.4.1](https://archive.org/details/windowblinds-341) (2001) for Windows. They were not opened
- Themes made to order: [Nintendo of Europe](https://archive.org/details/nintendo-desktop-themes-WindowBlinds) (2002, for WindowBlinds 4.5) and [Xbox](https://archive.org/details/officialxboxthemeandwmpskin) (2002, works without a paid copy). They were not opened

## Related formats

- [WindowBlinds animation (NWA)](../w/windowblinds-animation.md)
- [DeskScapes Dream](../d/deskscapes-dream.md)

## Technical specification

This is the simple form, UIS1, as the tutorial shows it.

**Pictures of the frame**

| Setting | Section | Contents of the picture |
|---|---|---|
| `HorzFrame` | `[Borders]` | from the top: bottom border of the active window, bottom border of an inactive window, title bar of the active window, title bar of an inactive window |
| `VertFrame` | `[Borders]` | from the left: left border active, left border inactive, right border active, right border inactive |

The side borders are 4 pixels wide. The title bar is 23 pixels high, unless the skin says otherwise.

The names in the skin start with the name of its folder, as in `Windows31\vertical.bmp`.

**Which part is repeated**

Eight settings in `[Borders]` say how many pixels at each end of a side are drawn once. What lies between is repeated: `TopTopHeight` and `TopBotHeight` for the title bar, and the same pair starting with `Left`, `Right` and `Bottom`.

**Title bar**

| Setting | Section | Meaning |
|---|---|---|
| `SkinName`, `SkinAuthor` | `[TitlebarSkin]` | name of the skin and of its maker |
| `ActiveTitle` | `[TitlebarSkin]` | a preview picture |
| `TextLeftShift` | `[Caption]` | distance of the title from the left, in pixels |
| `ButtonCount` | `[Caption]` | number of buttons |

**Buttons**

Each button has a section, from `[Button0]` on.

| Setting | Meaning |
|---|---|
| `XCoord`, `YCoord` | place |
| `Align` | side from which the place is counted: 0 left, 1 right |
| `Action` | 0 close, 1 maximise or restore, 2 minimise |
| `ButtonImage` | a picture with three states: up, pressed, disabled |
| `Visibility` | 0 always, 20 if the window can be maximised, 22 if it can be minimised, 3 if it can be restored |

**Newer skins**

This comes from the help of SkinStudio 6, which describes the screens of that program and not the file.

- The pictures in a skin are TGA or BMP files.
- In UIS2, pink areas of a picture can be made see-through.
- Most buttons on a title bar have eight states, four for the active window and four for an inactive one: normal, under the mouse, pressed, disabled.
- The Start button has five states, each in a part of equal size.

## Open questions and notes

- The settings of UIS2 weren't found in a public description.
- The tutorial has the three states of a button in a picture that this page didn't open, so whether they lie side by side isn't known.

## Sources

- [The UIS1 Tutorial, Stardock](https://www.stardock.com/products/windowblinds/skinning/uis1tutorial.html)
- [SkinStudio help: Changing title bars and borders](https://archive.stardock.com/products/skinstudio/help/changing_titlebars_and_borders.htm)
- [Stardock: How do I make skins for WindowBlinds?](https://stardock.atlassian.net/wiki/spaces/SHC/pages/1326186552/How+do+I+make+skins+for+WindowBlinds)
- [SkinStudio help: Skinning the Start Bar](https://archive.stardock.com/products/skinstudio/help/skinning_start_bar.htm)
- [SkinStudio help: Making Title Bar Buttons](https://archive.stardock.com/products/skinstudio/help/making_titlebar_buttons.htm)
- [windowblinds-modern, description](https://github.com/YellowAfterlife/windowblinds-modern/tree/4670654930488f7ca39df34bdd4e6ccf965003ba)
- [Skins for WindowBlinds](https://archive.org/details/customization-museum-wincustomize-windowblinds), 23 of them opened
