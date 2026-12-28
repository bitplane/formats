---
id: 4x4-off-road-racing-pck
name: "4x4 Off-Road Racing graphics (PCK)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pck"]
mime_types: []
platforms: ["DOS"]
developers: ["Epyx"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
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

# 4x4 Off-Road Racing graphics (PCK)

Screens, track backgrounds and sprites from the DOS version of the racing game 4x4 Off-Road Racing. The pixels have 4 colours and are packed by counting repeats. The size and the colours of each picture are in the game's program, not in the file.

## How to recognise it

Nothing in the file marks it. The names are fixed by the game, so they are the best guide: `TITLE.PCK` and `STREET.PCK` are screens, `MAPS.PCK` and `*BCK.PCK` are backgrounds, `*SPR.PCK`, `*OBS.PCK` and `TRUCKS.PCK` are sprites.

## Versions and variants

| Kind | Files | Size | Order of the rows |
|---|---|---|---|
| Full screen | `HALLFAME`, `MART`, `ROAD`, `RSCREEN`, `SELECT`, `SHOP`, `STORES`, `STREET`, `TITLE`, `TRUCKSCR` | 320x200 | all even rows, then all odd rows |
| Background | `MAPS` | 320 wide, several pictures | top to bottom |
| Background | `BAJABCK`, `DVALBCK`, `GEORBCK`, `MICHBCK` | 576 wide | top to bottom |
| Sprites | `TRUCKS` | 176 wide | top to bottom |
| Sprites | `HIGHLSPR`, `KATACSPR`, `KATANSPR`, `STORMSPR`, `TARACSPR`, `TARANSPR` | 40 to 48 wide | top to bottom |
| Road objects | `BAJAOBS`, `DVALOBS`, `GEOROBS`, `MICHOBS` | 24 wide | top to bottom |

The sprite files hold several pictures, and each picture has a mask that says which pixels are clear.

## What opens it

| Program | What it does |
|---|---|
| Viewer by TheAlmightyGuru (FreeBASIC source on [ModdingWiki](https://moddingwiki.shikadi.net/wiki/4x4_Off-Road_Racing_Full_Screen_Graphic_Format)) | shows all three kinds; the widths of some sprites are not right |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from Epyx was found, and one search found no second reader or description. ModdingWiki has a page for each kind:

- [Full screen graphics](https://moddingwiki.shikadi.net/wiki/4x4_Off-Road_Racing_Full_Screen_Graphic_Format), with the source of a viewer
- [Background graphics](https://moddingwiki.shikadi.net/wiki/4x4_Off-Road_Racing_Graphic_Format)
- [Sprites](https://moddingwiki.shikadi.net/wiki/4x4_Off-Road_Racing_Sprite_Format)

## Samples

- The [game](https://archive.org/details/msdos_4x4_Off_Road_Racing_1988) itself: `4x4_Off_Road_Racing_1988.zip` has all its `.PCK` files, of May to July 1988, such as `TITLE.PCK`, `STREET.PCK`, `MAPS.PCK` and `TRUCKS.PCK`

## Original software

- [4x4 Off Road Racing](https://archive.org/details/msdos_4x4_Off_Road_Racing_1988), Epyx, 1988, for DOS

It was not opened for this page.

## Related formats

None known.

## Technical specification

There is no header. The whole file is a list of pairs of bytes:

| Byte | Meaning |
|---|---|
| 0 | 4 pixels, 2 bits each, the leftmost in the highest bits |
| 1 | how many times to put them down |

In a full screen the even rows come first (0, 2, 4 and so on), then some filling that is not shown, then the odd rows. This is how the memory of a CGA card is laid out: the 100 rows of 80 bytes are followed by 192 bytes that the screen doesn't use. The viewer skips exactly these 192 unpacked bytes. The text on the wiki says 1,408 bytes, which doesn't fit its own viewer.

The colours are chosen by the program. The viewer uses these for pixel values 0 to 3, given as numbers in the usual 16-colour set:

| Card | Screens and maps | Baja and Michigan | Death Valley and Georgia |
|---|---|---|---|
| EGA | 0, 1, 4, 7 | 0, 3, 4, 15 | 0, 3, 4, 14 |
| CGA | 0, 11, 12, 15 | 0, 11, 12, 15 | 0, 10, 12, 14 |

The trucks (`TRUCKS`) have the colours of the screens. The sprites seen while driving, such as `HIGHLSPR`, have those of Baja.

## Open questions and notes

- The width of every sprite is not known. The author of the viewer says that his list is incomplete.
- How the masks are placed next to the pictures isn't described.
- ModdingWiki's page on the game names the files `.pcx`; its three format pages and the viewer say `.pck`.

## Sources

- [ModdingWiki: 4x4 Off-Road Racing](https://moddingwiki.shikadi.net/wiki/4x4_Off-Road_Racing) (year and publisher)
- [Full screen graphics](https://moddingwiki.shikadi.net/wiki/4x4_Off-Road_Racing_Full_Screen_Graphic_Format)
- [Background graphics](https://moddingwiki.shikadi.net/wiki/4x4_Off-Road_Racing_Graphic_Format)
- [Sprites](https://moddingwiki.shikadi.net/wiki/4x4_Off-Road_Racing_Sprite_Format)
