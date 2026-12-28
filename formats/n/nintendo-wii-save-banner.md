---
id: nintendo-wii-save-banner
name: "Wii save banner (WIBN)"
also_known_as: ["banner.bin", "WIBN"]
kinds: ["raster", "icon or cursor", "animation"]
extensions: ["bin"]
mime_types: []
platforms: ["Wii"]
developers: ["Nintendo"]
first_released: ">=2006"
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

# Wii save banner (WIBN)

The picture, icons and title that the Wii shows for a saved game. On the console it is a file `banner.bin`; when a save is copied to an SD card, it becomes the second part of the header of the file `data.bin`.

## How to recognise it

The four characters `WIBN` at the start of `banner.bin`. In `data.bin` they stand at 20h, but that header is encrypted.

## Versions and variants

The size tells the number of icons: 72A0h bytes for one, F0A0h for eight. The WiiBrew wiki has also seen BAA0h, which fits five.

## What opens it

| Program | What it does |
|---|---|
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/WiiSave.cpp) | shows the pictures; for `data.bin` it needs the console's common key for SD cards |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WiiBrew: Savegame Files](https://wiibrew.org/wiki/Savegame_Files): `data.bin` with the banner part
- [ROM Properties: wii_banner.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/wii_banner.h): the structure
- [Nintendo Wii SDK documentation](https://archive.org/details/wii-sdk): `Wii SDK.zip` has the maker's paper `IconBanner_Specification.pdf`. It was not opened for this page

## Samples

- [Saved games of the Wii](https://archive.org/details/wii-saves-not-mine): `wii saves not mine.zip` has 38 folders, each with a file `banner.bin`

## Original software

- [Mario Kart Wii](https://archive.org/details/mario-kart-wii-usa-en-fr-es_202406) (Nintendo, 2008, Wii), American
- [New Super Mario Bros. Wii](https://archive.org/details/new-super-mario-bros-wii_202509) (Nintendo, 2009, Wii), American

None of them was opened for this page.

## Related formats

- [GameCube memory card save (GCI)](../g/gamecube-memory-card-save.md): the older console's form
- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): textures with the same colour forms

## Technical specification

Numbers have the high byte first.

| Offset | Size | Content |
|---|---|---|
| 00h | 4 | `WIBN` |
| 04h | 4 | flags: 1 the save may not be copied, 10h the icon runs forwards and then backwards |
| 08h | 2 | speed of the icons, two bits for each frame, the first in the lowest bits; 0 for no animation, 1 to 3 slower and slower |
| 0Ah | 22 | reserved |
| 20h | 64 | title, UTF-16 |
| 60h | 64 | second title, UTF-16 |
| A0h | 24,576 | banner of 192 by 64 pixels |
| 60A0h | 4,608 each | one to eight icons of 48 by 48 pixels |

All pictures are in the colour form RGB5A3, two bytes per pixel, in tiles of 4 by 4 pixels. With the top bit set, a pixel has 5 bits each of red, green and blue; with it clear, 3 bits of opacity and 4 bits each of red, green and blue.

The header of `data.bin` (F0C0h bytes) is a main part of 32 bytes and then this banner, packed together with AES-128 in CBC mode. The key and the starting value are the same for all consoles. [WiiBrew](https://wiibrew.org/wiki/Savegame_Files) calls them `sd-key` and `sd-iv`, but its page doesn't give the values.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Wii>
- [WiiBrew: Savegame Files](https://wiibrew.org/wiki/Savegame_Files)
- [ROM Properties: wii_banner.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/wii_banner.h)
