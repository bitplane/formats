---
id: crack-art
name: "Crack Art"
also_known_as: []
kinds: ["raster"]
extensions: ["ca1", "ca2", "ca3"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Detlef Röttger", "Jan Borchers"]
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Crack Art"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["crackArt"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Crack Art

Pictures from Crack Art, a shareware paint program for the Atari ST by Detlef Röttger and Jan Borchers.

## How to recognise it

Files begin with ASCII "`CA`".

Names other tools give it: `Crack Art bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.ca1` | not found | 320 × 200 pixels, 16 colours | [MultimediaWiki](https://wiki.multimedia.cx/index.php?title=Crack_Art) |
| `.ca2` | not found | 640 × 200 pixels, 4 colours | as above |
| `.ca3` | not found | 640 × 400 pixels, 2 colours | as above |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: plain and packed, three screen modes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- Crack Art
  - <http://cd.textfiles.com/crawlycrypt2/graphics/crack136/crackart/>
  - [CrackArt v1.3 TT+](http://dhs.nu/files.php?t=single&ID=14)
  - <http://www.page6.org/st_lib/standard/st0707.php>
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

- [CrackArt file format](https://temlib.org/AtariForumWiki/index.php/CrackArt_file_format), AtariForumWiki: the header and every code of the packing

### More links

- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=Crack_Art)
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)

## Samples

- <http://cd.textfiles.com/suzybatari1/games/game_d2k/gchess31/pic/>
- [dexvert samples: crackArt](https://sembiance.com/fileFormatSamples/image/crackArt/)

## Original software

None recorded yet.

## Related formats

- [Degas](../d/degas-image.md): another paint format of the Atari ST with the same three sizes

## Technical specification

From the AtariForumWiki's description, checked against RECOIL's source. Numbers of two bytes have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `CA` |
| 2 | 1 | 0 not packed, 1 packed |
| 3 | 1 | screen mode: 0 low, 1 medium, 2 high |
| 4 | 32, 8 or 0 | 16, 4 or no colours, 2 bytes each, as in [NEOchrome](../n/neochrome.md) |
| | | the picture |

In a plain file, the 32,000 bytes of the screen follow, as they lie in the Atari's memory.

A packed picture starts with 4 bytes: a marker, a fill byte, and a step of 2 bytes. The whole screen is first set to the fill byte. If the step is 0, that is the picture and nothing follows. Otherwise the bytes are not written one after another but a step apart. When the end of the screen is passed, writing goes on at the first place that has not been reached.

A byte that is not the marker stands for itself. After the marker comes a code:

| Code | What follows | Meaning |
|---|---|---|
| 0 | count (1 byte), value | the value, count + 1 times |
| 1 | count (2 bytes), value | the value, count + 1 times |
| 2 | 0 | end of the picture |
| 2 | count (2 bytes, the first not 0) | the fill byte, count + 1 times |
| the marker | nothing | one byte equal to the marker |
| anything else | value | the value repeated; the code is the count (see below) |

The picture ends at code 2 followed by 0, or when all 32,000 bytes are written.

## Open questions and notes

The sources differ on the last code in the table. The AtariForumWiki says the value is repeated as many times as the code says. RECOIL repeats it once more than that.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Crack_Art), CC0
- [dexvert: `src/format/image/crackArt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/crackArt.js)
- [recoil: `recoil.fu` line 13258](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13258)
- [recoil: `recoil.fu` line 1833](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1833), the unpacking
- [CrackArt file format](https://temlib.org/AtariForumWiki/index.php/CrackArt_file_format), AtariForumWiki
