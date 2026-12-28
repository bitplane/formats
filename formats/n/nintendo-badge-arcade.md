---
id: nintendo-badge-arcade
name: "Nintendo Badge Arcade badge (PRBS, CABS)"
also_known_as: ["PRBS", "CABS"]
kinds: ["raster", "icon or cursor"]
extensions: ["prb", "cab"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: ">=2014"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Nintendo Badge Arcade badge (PRBS, CABS)

Pictures for the home menu of the Nintendo 3DS, from the program Nintendo Badge Arcade. Players win small badges there and can stick them onto the menu. A `.prb` file holds one badge, a `.cab` file the picture and the names of a set of badges.

## How to recognise it

The four characters `PRBS` or `CABS` at the start. A `.cab` file is not a Microsoft cabinet here.

## Versions and variants

A badge can also be a "mega badge", which covers several places of the menu, for example 2 by 2.

## What opens it

| Program | What it does |
|---|---|
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Other/NintendoBadge.cpp) | shows badges and sets |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ROM Properties: badge_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Other/badge_structs.h): both headers and the places of the pictures; it names two more programs for these files, CaitSith2's BadgeArcadeTool and TheMachinumps' Advanced-badge-editor (not opened for this page)

## Samples

- [Badge Arcade data](https://archive.org/details/badge-arcade-data): the machines and badges that the program loaded from Nintendo, such as `USA/v130/allbadge_v130.dat`
- [3DS badges](https://archive.org/details/3-ds-badges.-7z): a collection of the badges

## Original software

- [Nintendo Badge Arcade](https://archive.org/details/nintendo-badge-arcade) (Nintendo, Nintendo 3DS): the first version and an update. Changed copy: decrypted; no unchanged copy was found

It was not opened for this page.

## Related formats

- [Nintendo 3DS icon file (SMDH)](../n/nintendo-3ds-smdh.md): the normal icon of a program on this menu

## Technical specification

Numbers have the low byte first.

**PRBS**

| Offset | Size | Content |
|---|---|---|
| 000h | 4 | `PRBS` |
| 03Ch | 4 | number of the badge |
| 044h | 48 | name of the picture |
| 074h | 48 | name of the set |
| 0A4h | 8 | program that the badge starts; all FF for none |
| 0B8h | 4 | width of a mega badge, in badges |
| 0BCh | 4 | its height |
| 0E0h | 16 × 256 | names in 16 languages, UTF-16, 128 characters each |
| 1100h | 3200h | the picture |
| 4300h | 3200h each | the parts of a mega badge, row by row from the left |

A picture is stored twice, first with 64 by 64 pixels and then with 32 by 32: 2000h bytes of colours, 800h bytes of opacity, 800h bytes of colours for the small one and 200h bytes of opacity. A colour has 5, 6 and 5 bits of red, green and blue; opacity has 4 bits per pixel.

**CABS**

| Offset | Size | Content |
|---|---|---|
| 000h | 4 | `CABS` |
| 024h | 4 | number of the set |
| 02Ch | 48 | name of the set |
| 068h | 16 × 256 | names in 16 languages |
| 2080h | 2000h | picture of 64 by 64 pixels, without opacity; only 48 by 48 of them are shown |

All pictures are in the tile order of the console, see [Nintendo 3DS icon file (SMDH)](../n/nintendo-3ds-smdh.md). The meaning of the bytes that are left out in the tables isn't known.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_Badge_Arcade>
- [ROM Properties: badge_structs.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Other/badge_structs.h)
