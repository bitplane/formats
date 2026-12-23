---
id: xyz-rpg-maker
name: "XYZ (RPG Maker)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["xyz"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "XYZ (RPG Maker)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rpgMakerXYZ"]
opened_by: "open tool"
status: researched
needs: []
---

# XYZ (RPG Maker)

XYZ is a raster graphics file format associated with the RPG Maker 2000 (RM2K) and RPG Maker 2003 game development software. It uses [zlib](https://fileformats.archiveteam.org/wiki/zlib) compression.

## How to recognise it

Files begin with ASCII "`XYZ1`".

Names other tools give it: `XYZ Graphics bitmap`, `RM2k XYZ Graphics Format :xyz:`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| EasyRPG Player | reads; no writing |
| wuimg | reads; no writing |
| xyz2png | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [EasyRPG Tools](https://github.com/EasyRPG/Tools)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)

## Documentation

- [XYZ-Format](https://www.makerpendium.de/index.php/XYZ-Format) (in German)
- [RPGMaker2k2k3/XYZ Dateiformat](http://www.rpg-studio.org/scientia/RPGMaker2k2k3/XYZ_Dateiformat) (in German)

### More links

- [RPG Maker 2000](https://en.wikipedia.org/wiki/RPG_Maker_2000)

## Samples

- [dexvert samples: rpgMakerXYZ](https://sembiance.com/fileFormatSamples/image/rpgMakerXYZ/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. After the signature come the width and the height, 16 bits each. The rest is packed with zlib: a palette of 256 colours with three bytes each, then one byte for each pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/XYZ_(RPG_Maker)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XYZ_(RPG_Maker)), CC0
- [EasyRPG Player: `image_xyz.cpp`](https://github.com/EasyRPG/Player/blob/master/src/image_xyz.cpp)
- [wuimg: `src/lib/xyz.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/xyz.c)
- [dexvert: `src/format/image/rpgMakerXYZ.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rpgMakerXYZ.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 392
- <https://www.makerpendium.de/index.php/XYZ-Format>
