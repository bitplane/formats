---
id: crack-art
name: "Crack Art"
also_known_as: []
kinds: ["raster"]
extensions: ["ca1", "ca2", "ca3"]
mime_types: []
platforms: ["Atari ST/STE"]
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

From MultimediaWiki and RECOIL. After `CA` come a byte that says if the file is packed (0 or 1) and a byte for the size (0, 1 or 2). Then come 16, 4 or no colours, 2 bytes each, high byte first. In a plain file the 32,000 bytes of the screen follow.

A packed file goes on with a marker byte, a byte that the whole screen is filled with first, and a step of 2 bytes. Runs of the same byte are shortened with the marker. The bytes are not written one after another but a step apart, and start again at the first free place when the end is reached.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Crack_Art), CC0
- [dexvert: `src/format/image/crackArt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/crackArt.js)
- [recoil: `recoil.fu` line 13258](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13258)
