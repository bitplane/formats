---
id: grass-slideshow
name: "Grass' Slideshow"
also_known_as: []
kinds: ["raster"]
extensions: ["hpm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Grass' Slideshow"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grassSlideshow"]
opened_by: "open tool"
status: researched
needs: []
---

# Grass' Slideshow

The pictures of Grass' Slideshow, a show of drawings for the Atari 8-bit computers from 1996.

## How to recognise it

Extension `.hpm`. There is no signature. dexvert notes that other `.hpm` files, always 19,203 bytes long, are something else.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| Yvonne | reads it, according to notes in RECOIL's source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Grass' slideshow](http://atari.fox-1.nl/atari-400-800-xl-xe/grass-slideshow/): about the show

## Samples

- [dexvert samples: grassSlideshow](https://sembiance.com/fileFormatSamples/image/grassSlideshow/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: 7,680 bytes of screen memory, packed in runs. The colours are not stored. Only the last byte gives one of them, and RECOIL knows the others for each picture of the show.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Grass%27_Slideshow), CC0
- [recoil: `recoil.fu` line 16965](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16965)
- Date: [atari.fox-1.nl: Grass Slideshow](https://atari.fox-1.nl/atari-400-800-xl-xe/grass-slideshow/)
