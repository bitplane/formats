---
id: gamecube-disc-banner
name: "GameCube disc banner (BNR1, BNR2)"
also_known_as: ["opening.bnr", "BNR1", "BNR2"]
kinds: ["raster", "icon or cursor"]
extensions: ["bnr"]
mime_types: []
platforms: ["GameCube"]
developers: ["Nintendo"]
first_released: ">=2001"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# GameCube disc banner (BNR1, BNR2)

The file `opening.bnr` on a GameCube disc. It holds the small picture and the texts that the console's menu shows for the disc.

## How to recognise it

The four characters `BNR1` or `BNR2` at the start.

## Versions and variants

| Signature | Where | Texts |
|---|---|---|
| `BNR1` | Japan and America | one set, file size 6,496 bytes |
| `BNR2` | Europe | six sets: English, German, French, Spanish, Italian, Dutch; 8,096 bytes |

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/GcBnr.cs) | reads and writes the picture and the texts |
| [ROM Properties Page shell extension](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/gcn_banner.h) | shows the picture and the texts |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/gamecube/banner.rs) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ROM Properties: gcn_banner.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/gcn_banner.h): the structure
- [Kuriimu2: GcBnr.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/GcBnr.cs): the source of another reader

## Samples

- [Test file of fillyfoal](https://github.com/tibordp/fillyfoal/blob/871ea91c148e1e3a0359e65cd876be4d893e6067/tests/fixtures/synthetic/gc-banner/opening.bnr): `opening.bnr` (6,496 bytes), made up for a test, not from a game

## Original software

- [P.N.03, European demo disc](https://archive.org/details/dpnp-08): 5 August 2003, `DPNP08.iso` (1,459,978,240 bytes)

Every disc has its own banner; the maker's tool for it was not found.

## Related formats

- [GameCube memory card save (GCI)](../g/gamecube-memory-card-save.md): banner and icons of a save
- [Wii save banner (WIBN)](../n/nintendo-wii-save-banner.md): the banner of a Wii save

## Technical specification

| Offset | Size | Content |
|---|---|---|
| 0000h | 4 | `BNR1` or `BNR2` |
| 0004h | 28 | not used |
| 0020h | 6,144 | the picture |
| 1820h | 320 each | the texts |

The picture has 96 by 32 pixels in the colour form RGB5A3, two bytes per pixel, high byte first. It is cut into tiles of 4 by 4 pixels, from left to right and from top to bottom; inside a tile the pixels run row by row. With the top bit set, a pixel has 5 bits each of red, green and blue; with it clear, 3 bits of opacity and 4 bits each of red, green and blue.

One set of texts: short name (32 bytes), short company name (32), full name (64), full company name (64) and description (128).

## Open questions and notes

The Wii has a file with the same name, `opening.bnr`, but it is a different format: an archive with moving scenes and sound.

## Sources

- Date: <https://en.wikipedia.org/wiki/GameCube>
- [ROM Properties: gcn_banner.h](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/Console/gcn_banner.h)
- [Kuriimu2: GcBnr.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/GcBnr.cs)
