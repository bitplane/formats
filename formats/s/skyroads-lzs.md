---
id: skyroads-lzs
name: "SkyRoads LZS"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["lzs"]
mime_types: []
platforms: ["DOS"]
developers: ["BlueMoon Software"]
first_released: "<=1992"
date_basis: "sourced limit: the date of a file in the beta version of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["skyRoadsLZS"]
opened_by: "open tool"
status: researched
needs: []
---

# SkyRoads LZS

Pictures from SkyRoads, a DOS game of 1993 by BlueMoon Software from Estonia.

## How to recognise it

Files start with `CMAP`. `PICT` follows after the palette.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: SkyRoads Image Format](https://moddingwiki.shikadi.net/wiki/SkyRoads_Image_Format)
- [ModdingWiki: SkyRoads compression](https://moddingwiki.shikadi.net/wiki/SkyRoads_compression)

## Samples

- [dexvert samples: skyRoadsLZS](https://sembiance.com/fileFormatSamples/image/skyRoadsLZS/)
- `ANIM.LZS`, `CARS.LZS`, `DASHBRD.LZS` and `INTRO.LZS` in [SkyRoads](https://archive.org/details/SkyRoads)
- `ANIM.LZS` and `WORLD0.LZS` in the [beta](https://archive.org/details/Skyroads_Beta_Cosmonaut2)

## Original software

- [SkyRoads](http://www.bluemoon.ee/history/skyroads/), DOS, on the maker's own page: the full game and the SkyRoads Xmas Special, both free, and a demo of each
- [SkyRoads](https://archive.org/details/SkyRoads) at archive.org
- [SkyRoads, beta](https://archive.org/details/Skyroads_Beta_Cosmonaut2), December 1992

## Related formats

None known.

## Technical specification

Low byte first. After `CMAP` come the number of colours, the RGB palette and two unknown bytes for each colour. After `PICT` come a zero, the height and then the width, 16 bits each. The picture has one byte for each pixel and is packed with a kind of LZ compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: [SkyRoads, beta](https://archive.org/details/Skyroads_Beta_Cosmonaut2), whose `ANIM.LZS` is dated 4 December 1992
- [wuimg: `src/lib/skyroads.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/skyroads.c)
- <https://moddingwiki.shikadi.net/wiki/SkyRoads_Image_Format>
- [Wikipedia: SkyRoads](https://en.wikipedia.org/wiki/SkyRoads_%28video_game%29): the year of the game
