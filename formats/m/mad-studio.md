---
id: mad-studio
name: "Mad Studio"
also_known_as: []
kinds: ["raster"]
extensions: ["gr0", "gr1", "gr2", "gr3", "an2", "an4", "an5", "tl4", "mpl", "msl"]
mime_types: []
platforms: ["Atari 8-bit", "Windows"]
developers: []
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "Mad Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["madStudio"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Mad Studio

Several small file types from Mad Studio, a Windows program from 2016 for making screens and shapes for 8-bit Atari computers. Some are screens built from characters, some are bitmaps and some are hardware sprites.

## How to recognise it

There is no signature. Each kind is told by its extension and size.

| Extension | What it is | Size in bytes |
|---|---|---|
| `.gr0` | text screen, 40×24 characters | 960 or 1024 |
| `.gr1` | large text, 20×24 | 480, or 485 with colours |
| `.gr2` | larger text, 20×12 | 240, or 245 with colours |
| `.gr3` | bitmap of big blocks | 244 |
| `.an2` | text screen of any size up to 40×24 | 2 + columns × rows |
| `.an4`, `.an5` | coloured text screens | |
| `.tl4` | tile of up to 4×5 characters | 2 + columns × rows × 9 |
| `.mpl` | player (sprite) in several colours | 9 or 14 + height × 4 |
| `.msl` | missile (small sprite) | 2 + height |

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all the kinds above |
| dexvert | knows them by extension only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found for the file formats. RECOIL's source is the only description.

- [Mad Studio thread on AtariAge](https://web.archive.org/web/20171231085333/http://atariage.com/forums/topic/258728-mad-studio/) (archived copy), by the program's author

## Samples

- [dexvert samples: madStudio](https://sembiance.com/fileFormatSamples/image/madStudio/)

## Original software

- [Mad Studio thread on AtariAge](https://web.archive.org/web/20171231085333/http://atariage.com/forums/topic/258728-mad-studio/) (archived copy): versions were attached to the posts

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

- `.gr0`, `.gr1` and `.gr2` hold one byte per character; the last two can have five colours at the end.
- `.gr3` holds 240 bytes of pixels and four colours.
- `.an2` starts with the number of columns minus 1 and rows minus 1, then the characters.
- `.tl4` starts with columns and rows. Each character has eight bytes of shape and one byte that switches a colour.
- `.mpl` starts with the height, four positions and four colours. The shapes of the four players come last, one after another. A newer form has a longer header.
- `.msl` starts with the height and one colour, then one byte per row with two pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mad_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mad_Studio), CC0
- [recoil: `recoil.fu` line 18683](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18683)
- [dexvert: `src/format/image/madStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/madStudio.js)
- [RECOIL: `formats.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/formats.xml)
- <https://web.archive.org/web/20171231085333/http://atariage.com/forums/topic/258728-mad-studio/>
