---
id: movie-maker
name: "Movie Maker"
also_known_as: []
kinds: ["animation"]
extensions: ["bkg", "shp"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Interactive Picture Systems", "Electronic Arts"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Movie Maker"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["movieMaker"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Movie Maker

Backgrounds and moving shapes from Movie Maker, an animation program for 8-bit Atari computers. Interactive Picture Systems made it and Electronic Arts published it in 1985.

## How to recognise it

There is no signature. `.bkg` files (backgrounds) are 3,856 bytes long. `.shp` files (shapes) are 1,024 or 4,384 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes backgrounds and shape files of 4,384 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found for the file format. RECOIL's source is the only description.

- [MovieMaker at Atarimania](https://www.atarimania.com/games/atari-400-800-xl-xe-utilities-moviemaker-27169): makers and year

## Samples

- [dexvert samples: movieMaker](https://sembiance.com/fileFormatSamples/image/movieMaker/)

## Original software

- [MovieMaker at Atarimania](https://www.atarimania.com/games/atari-400-800-xl-xe-utilities-moviemaker-27169)

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Both kinds hold a screen of 160×96 pixels with two bits each (3,840 bytes) and then four colours. In a background the picture is at the start. In a shape file of 4,384 bytes it begins at offset 528.

## Open questions and notes

- RECOIL treats `.shp` files of 1,024 bytes as shapes from another program, [Blazing Paddles](../b/blazing-paddles.md). The ArchiveTeam wiki lists the size for Movie Maker.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Movie_Maker), CC0
- [recoil: `recoil.fu` line 16686](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16686)
- Date: <https://www.atarimania.com/games/atari-400-800-xl-xe-utilities-moviemaker-27169>
