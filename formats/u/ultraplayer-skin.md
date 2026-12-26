---
id: ultraplayer-skin
name: "UltraPlayer skin"
also_known_as: ["USK"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["usk"]
mime_types: []
platforms: ["Windows"]
developers: ["UltraCo"]
first_released: "<=2000"
date_basis: "sourced limit: the oldest skin at hand is from 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# UltraPlayer skin

Skins of UltraPlayer, a music player for Windows. One file holds all pictures of the windows and buttons, then a text that says where each of them goes.

## How to recognise it

`01 00 00 00 28 00 00 00` at the start. The second number is the size of a Windows bitmap header. The file ends with a text that has a section `[BITMAP_FILES]`. All five files that were opened are like this.

## Versions and variants

Skins from 2000 to 2003 were opened, and all have the same layout.

## What opens it

| Program | What it does |
|---|---|
| UltraPlayer (Windows, closed) | the program itself |

## Documentation

No description by the maker was found.

## Samples

- 23 skins from 2000 to 2003 in `skins.zip` of [this item](https://archive.org/details/ultra-2112) at the Internet Archive

## Original software

- [UltraPlayer 2.112](https://archive.org/details/ultra-2112) (2003) at the Internet Archive
- [UPSkins](https://archive.org/details/UPSkins) at the Internet Archive, a packed collection. It was not opened

The program was not run for this page.

## Related formats

- [BMP](../b/bmp.md): the pictures inside, without the first 14 bytes of a BMP file

## Technical specification

No description was found. This was worked out from five skins, and with it all five can be read to the last byte. Numbers have the low byte first.

The file has 79 places for pictures. Each starts with a u32: 0 is an empty place, and 1 means that a picture follows.

| Bytes | Content |
|---|---|
| 40 | Windows bitmap header (`BITMAPINFOHEADER`). 8 or 24 bits for a pixel, not packed |
| 1,024 | 256 colours of 4 bytes, also in a picture with 24 bits |
| row length × height | rows, from the bottom up |
| 4 | leftovers, no known use |

**Row length.** It is not the one of a BMP file. The width is raised to the next multiple of 4, and by a whole 4 if it already is one. This many pixels are stored for each row: (width / 4, rounded down, + 1) × 4 pixels of 1 or 3 bytes.

After the last place comes a u32 with the length of a text, and then the text, which ends the file. It is the skin's settings in the style of a Windows INI file:

- `[BITMAP_FILES]` gives each picture a name and the file it came from, such as `BMP_MAIN_1=minface.bmp`
- `[COLORS]` gives colours as three decimal numbers
- `[MAIN_SCREEN_CONTROL_1]` and so on describe the buttons, sliders and displays, with their place in the window and in the pictures

**Which picture is in which place.** Compared with the names in the text, the places seem to be fixed. Counted from 0:

| Places | Names in the text |
|---|---|
| 0 to 5 | `BMP_MAIN_1`, `_2`, `_EQ`, `_PL`, `_OPTIONS`, `_TOOLTIPS` |
| 6 to 11 | the matching `BMP_MASK_` pictures, which give the windows their shape |
| 12 to 27 | buttons, in pairs: `BMP_BTNS1_PRESSED`, `BMP_BTNS1_MO`, then the same for 2 to 8 |
| 28 to 37 | sliders, in pairs: `BMP_SLIDER1_BK`, `BMP_SLIDER1_BTN`, then the same for 2 to 5 |
| 52, 53 | `BMP_KNOB1`, `BMP_KNOB2` |
| 60 to 62 | `BMP_NUMBERS1` to `3` |
| 65 to 68 | `BMP_INDICATOR1` to `4` |
| 70 | `BMP_ANIM1` |
| 78 | `BMP_LOGO` |

## Open questions and notes

- The places that were empty in all five skins

## Sources

- [UltraPlayer at the Internet Archive](https://archive.org/details/ultra-2112)
