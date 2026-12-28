---
id: stardock-bootskin
name: "Stardock BootSkin"
also_known_as: ["BootSkin theme", "XP boot screen"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["bootskin"]
mime_types: []
platforms: ["Windows"]
developers: ["Stardock"]
first_released: "<=2003"
date_basis: "sourced limit: the date of a guide"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# Stardock BootSkin

A start screen for Windows 2000 and Windows XP, used by the program BootSkin. It consists of two BMP pictures with 16 colours and a small settings file. A later version for Windows Vista uses one ordinary picture.

## How to recognise it

The settings file `bootskin.ini` starts with a section `[BootSkin]`. How the single file with the extension `.bootskin` is built isn't described in the sources.

## Versions and variants

- **BootSkin** for Windows 2000 and XP: a screen of 640 × 480 pixels with 16 colours and a moving bar.
- **BootSkin Vista**: made from a PNG, JPEG, GIF or BMP file of at most 10 MB. The extension is the same.

## What opens it

| Program | What it does |
|---|---|
| Stardock BootSkin | uses them, and can save an installed one as a single file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Art of Making BootSkins](https://forums.stardock.com/1886/the-art-of-making-bootskins) is a guide on the maker's forum.
- [The guide to BootSkin Vista](https://archive.stardock.com/products/bootskin/help/appx_b_faq.htm).

## Samples

- [XP-tan v3.1](https://archive.org/details/xp-tan-v-3.1) (2009): a ZIP archive with `bootskin.ini` and two BMP pictures in the folder `XPtan`

## Original software

- Stardock BootSkin. SkinStudio by the same firm can bring a picture down to 16 colours for it.

## Related formats

- [Stardock Tiles skin](../s/stardock-tiles-skin.md)
- [CursorFX theme](../c/cursorfx-theme.md)

## Technical specification

`bootskin.ini` has one section, `[BootSkin]`:

| Name | What it is |
|---|---|
| `Type` | 0 |
| `Name`, `Author`, `Description` | about the skin |
| `Screen` | BMP file with the whole screen |
| `ProgressBar` | BMP file with the moving part |
| `ProgressBarX`, `ProgressBarY` | where the bar starts |
| `ProgressBarWidth` | how far it moves before it starts again |

Both pictures use 4 bits for each pixel.

## Open questions and notes

- The size of 640 × 480 comes from an answer by a reader of the guide.

## Sources

- [The Art of Making BootSkins](https://forums.stardock.com/1886/the-art-of-making-bootskins)
- [BootSkin Vista guide, questions](https://archive.stardock.com/products/bootskin/help/appx_b_faq.htm)
- [BootSkin Vista guide, loading](https://archive.stardock.com/products/bootskin/help/load_a_bootskin.htm)
- [XP-tan v3.1](https://archive.org/details/xp-tan-v-3.1), a skin of 2009
