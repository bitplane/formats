---
id: gfa-artist
name: "GFA Artist"
also_known_as: []
kinds: ["raster"]
extensions: ["art"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Dirk van Assche"]
first_released: "1987"
date_basis: "sourced: Atarimania gives 1987 for the edition of MichTron, [page of the program](https://www.atarimania.com/utility-atari-st-gfa-artist_28321.html)"
registry_ids:
  just_solve: "GFA Artist"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gfaArtist"]
opened_by: "open tool"
status: researched
needs: []
---

# GFA Artist

GFA Artist is a graphics program for the Atari ST. Written by Dirk van Assche and published by MichTron and GFA Systemtechnick.

## How to recognise it

Not recorded yet.

## Versions and variants

| Size | Kind | Source |
|---|---|---|
| 32,032 bytes | 16 colours | RECOIL |
| 34,360 bytes | different colours for each line | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: both kinds; read only |
| abydos | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atarimania: GFA Artist](http://www.atarimania.com/utility-atari-st-gfa-artist_28321.html)
- [Atari-Forum Wiki: GFA Artist](https://temlib.org/AtariForumWiki/index.php/GFA_Artist_file_format): both kinds field by field

## Samples

- [dexvert samples: gfaArtist](https://sembiance.com/fileFormatSamples/image/gfaArtist/)

## Original software

- [GFA Artist, MichTron](https://www.atarimania.com/st/dumps/gfa_artist_michtron.zip): 1987, two disks for the Atari ST, from its [page at Atarimania](https://www.atarimania.com/utility-atari-st-gfa-artist_28321.html)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 320 by 200 pixels in 4 bitplanes. The 32,032-byte kind has 16 colours (32 bytes) and then the pixels. No compression.

The 34,360-byte kind, by the Atari-Forum Wiki. The manual calls it "1000-Colors ON". Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of bitplanes, 4 |
| 2 | 2 | not used |
| 4 | 32,000 | the pixels, as in screen memory |
| 32,004 | 32 | 16 colours for use without the extra colours |
| 32,036 | 2,208 | 69 sets of 16 colours |
| 34,244 | 4 | moving colours: 0 off, 1 on |
| 34,248 | 4 | their speed, 0 to 20 |
| 34,252 | 36 | first colour of each of 9 moving ranges, 4 bytes each |
| 34,288 | 36 | last colour of each range |
| 34,324 | 36 | direction of each range: 0 off, 1 forward, 2 backwards |

The wiki doesn't know which set belongs to which row. RECOIL uses set (y + 5) ÷ 3 for row y, counted from 0 and without the remainder. So row 0 has set 1 (sets are counted from 0), rows 1 to 3 have set 2, rows 4 to 6 set 3, and set 0 isn't used.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GFA_Artist>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GFA_Artist), CC0
- [dexvert: `src/format/image/gfaArtist.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gfaArtist.js)
- [recoil: `recoil.fu` line 13001](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13001)
- [Atarimania: GFA Artist](http://www.atarimania.com/utility-atari-st-gfa-artist_28321.html)
- [Atari-Forum Wiki: GFA Artist](https://temlib.org/AtariForumWiki/index.php/GFA_Artist_file_format)
