---
id: nintendo-3ds-smdh
name: "Nintendo 3DS icon file (SMDH)"
also_known_as: ["SMDH"]
kinds: ["raster", "icon or cursor"]
extensions: ["smdh", "icn"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: ">=2011"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Nintendo 3DS icon file (SMDH)

The file with the two icons and the titles that the home menu of the Nintendo 3DS shows for a program. It is part of every program and also turns up as a file of its own when people make their own software for the console.

## How to recognise it

The four characters `SMDH` at the start. The file has 36C0h (14,016) bytes.

## Versions and variants

The same block sits inside other files: in the part `icon` of a program, in the last part of some `.cia` files, 400h bytes into it, and in `.3dsx` files, where the number at 20h gives its place if the header has 2Ch bytes or more.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/Smdh.cs) | reads and writes both icons |
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Handheld/Nintendo3DS_SMDH.cpp) | shows icons and titles |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/nintendo_3ds/smdh.rs) | shows the large icon, also from `.3dsx` and `.cia` files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [3dbrew: SMDH](https://www.3dbrew.org/wiki/SMDH): the whole structure
- [Martin Korth, "GBATEK"](https://problemkaputt.de/gbatek.htm): the chapter "3DS Files - Video Icons (SMDH)"

## Samples

- [Badge Arcade Themes](https://archive.org/details/body_lz_202401): a folder for each theme with a file `info.smdh`, such as `Badge Arcade Themes/ACNL - Festive Fun/info.smdh`
- [CTR-SDK 11.6.1](https://archive.org/details/ctr-sdk_11_6_1): `CTR-SDK/SDK/ctr_sdk/resources/banner/Default.icn` has the size of such a file (14,016 bytes)

## Original software

- [Nintendo 3DS SDK, CTR-SDK 11.6.1](https://archive.org/details/ctr-sdk_11_6_1): the development kit that Nintendo gave to makers of games. Nintendo did not publish it
- [FBI](https://archive.org/details/fbi.-3dsx) (Nintendo 3DS): a program by users, as a `.3dsx` file

None of them was opened for this page.

## Related formats

- [Nintendo DS banner](../n/nintendo-ds-banner.md): what the older DS uses
- [Nintendo 3DS banner (CBMD)](../n/nintendo-3ds-banner-cbmd.md): the moving banner of the same program

## Technical specification

Numbers have the low byte first.

| Offset | Size | Content |
|---|---|---|
| 0000h | 4 | `SMDH` |
| 0004h | 2 | version |
| 0006h | 2 | reserved |
| 0008h | 16 × 200h | titles, one set for each language |
| 2008h | 30h | settings: age ratings (16 bytes), regions, flags and others |
| 2038h | 8 | reserved |
| 2040h | 480h | small icon, 24 by 24 pixels |
| 24C0h | 1200h | large icon, 48 by 48 pixels |

One set of titles is in UTF-16: short title (80h bytes), long title (100h) and publisher (80h). The languages are Japanese, English, French, German, Italian, Spanish, simplified Chinese, Korean, Dutch, Portuguese, Russian and traditional Chinese; the last four sets are not used.

A pixel is a word with 5 bits of red (highest), 6 of green and 5 of blue. An icon is cut into tiles of 8 by 8 pixels, left to right and top to bottom. Inside a tile the pixels run in a Z pattern: of the number of a pixel, the bits 0, 2 and 4 give the column and the bits 1, 3 and 5 the row.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_3DS>
- [3dbrew: SMDH](https://www.3dbrew.org/wiki/SMDH)
- [Martin Korth, "GBATEK"](https://problemkaputt.de/gbatek.htm)
