---
id: rpg-maker-mv-picture
name: "RPG Maker MV encrypted picture"
also_known_as: ["RPGMVP", "PNG_"]
kinds: ["raster"]
extensions: ["rpgmvp", "png_"]
mime_types: []
platforms: ["Windows", "macOS", "web browser"]
developers: ["Kadokawa"]
first_released: ">=2015"
date_basis: "sourced limit: the year of the first version of the program"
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

# RPG Maker MV encrypted picture

A PNG file whose first 16 bytes are hidden, written by RPG Maker MV and MZ when a game is exported with encryption. Sound files get the same treatment under other endings.

## How to recognise it

The first 16 bytes are always 52 50 47 4D 56 00 00 00 00 03 01 00 00 00 00 00. They begin with `RPGMV`. The same bytes start encrypted sound files, so the ending tells them apart.

## Versions and variants

| Program | Picture | Sound |
|---|---|---|
| RPG Maker MV | `.rpgmvp` | `.rpgmvo` (Ogg), `.rpgmvm` (M4A) |
| RPG Maker MZ | `.png_` | `.ogg_`, `.m4a_` |

## What opens it

| Program | What it does |
|---|---|
| [RPG-Maker-MV-Decrypter](https://github.com/Petschko/RPG-Maker-MV-Decrypter) | turns pictures and sounds back, and can restore pictures without the key; it has moved to GitLab |
| [GARbro](https://github.com/crskycode/GARbro) | shows it if the key can be found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [corescript, `Decrypter.js`](https://github.com/rpgtkoolmv/corescript/blob/182e31449707ba7e406db0485c44c2a9d11e2dcd/js/rpg_core/Decrypter.js): the open core of RPG Maker MV itself, with the header and the way back
- [GARbro, `ImageRPGMV.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Experimental/RPGMaker/ImageRPGMV.cs): the header, and where to find the key
- [Wikipedia, RPG Maker](https://en.wikipedia.org/wiki/RPG_Maker): the dates of the versions

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): what is inside
- [XYZ (RPG Maker)](../x/xyz-rpg-maker.md): pictures of older versions of RPG Maker

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `RPGMV` and three zero bytes |
| 8 | 3 | version, 00 03 01 |
| 11 | 5 | 0 |
| 16 | 16 | the first 16 bytes of the PNG file, XORed with the key |
| 32 | | the rest of the PNG file, unchanged |

The key has 16 bytes. Each game has its own, written as hexadecimal text under `encryptionKey` in its file `System.json`.

The first 16 bytes of every PNG file are the same: the signature and the start of the header chunk. So the picture can be restored without the key by putting these bytes back. The key follows from any picture of a game in the same way.

## Open questions and notes

None recorded yet.

## Sources

- [corescript, `Decrypter.js`](https://github.com/rpgtkoolmv/corescript/blob/182e31449707ba7e406db0485c44c2a9d11e2dcd/js/rpg_core/Decrypter.js)
- [GARbro, `ImageRPGMV.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Experimental/RPGMaker/ImageRPGMV.cs)
- [Wikipedia, RPG Maker](https://en.wikipedia.org/wiki/RPG_Maker)
