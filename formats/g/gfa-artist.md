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
date_basis: "sourced"
registry_ids:
  just_solve: "GFA Artist"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gfaArtist"]
opened_by: "open tool"
status: researched
needs: ["original software"]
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

## Samples

- [dexvert samples: gfaArtist](https://sembiance.com/fileFormatSamples/image/gfaArtist/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 320 by 200 pixels in 4 bitplanes. The 32,032-byte kind has 16 colours (32 bytes) and then the pixels. In the other kind the pixels start at offset 4, and the colours for each line come after them. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GFA_Artist>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GFA_Artist), CC0
- [dexvert: `src/format/image/gfaArtist.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gfaArtist.js)
- [recoil: `recoil.fu` line 13001](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13001)
