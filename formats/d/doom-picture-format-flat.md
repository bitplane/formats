---
id: doom-picture-format-flat
name: "Doom picture format / flat"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["lmp", "titlepic", "interpic"]
mime_types: []
platforms: ["DOS"]
developers: ["id Software"]
first_released: "1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["doomPicture"]
opened_by: "open tool"
status: researched
needs: []
---

# Doom picture format / flat

The two picture formats inside the WAD files of the game Doom. The *picture* format, for monsters, objects, wall pieces and menus, stores columns with gaps for transparent parts. A *flat* is a floor or ceiling tile of 64 by 64 pixels.

## How to recognise it

No signature. Flats are exactly 4,096 bytes. Both are normally entries in a WAD file, not separate files.

## Versions and variants

| Kind | Difference | Source |
|---|---|---|
| picture | any size, transparent parts, drawing offset | Unofficial Doom Specs |
| flat | 64 by 64, plain bytes, no header | Unofficial Doom Specs |

## What opens it

| Program | What it does |
|---|---|
| doomPicture2PPM | decodes the picture: reads the column format; needs the game's palette, which is not in the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Unofficial Doom Specs 1.666](https://www.gamers.org/dhs/helpdocs/dmsp1666.html), chapters 5 and 6
- [Doom Wiki: Picture format](https://doomwiki.org/wiki/Picture_format) (address given by dexvert; the site refuses automated requests, so it was not opened)

## Samples

- [dexvert samples: doomPicture](https://sembiance.com/fileFormatSamples/image/doomPicture/)

## Original software

- Doom (1993), id Software. The game only reads the files

## Related formats

- [Doom ENDOOM text screen](../d/doom-endoom-text-screen.md): text screen in the same files

## Technical specification

Little-endian. One byte per pixel, as a number in the game's palette (`PLAYPAL` in the same WAD).

Picture: width, height, left offset and top offset (2 bytes each), then a 4-byte position for each column. A column is a list of strips: first row, number of pixels, an unused byte, the pixels, another unused byte. `FF` ends the column.

Flat: 4,096 bytes, row by row from the north-west corner.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Doom_(1993_video_game)>
- [dexvert: `bin/doomPicture2PPM/doomPicture2PPM.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/doomPicture2PPM/doomPicture2PPM.js)
- [The Unofficial Doom Specs 1.666](https://www.gamers.org/dhs/helpdocs/dmsp1666.html)
