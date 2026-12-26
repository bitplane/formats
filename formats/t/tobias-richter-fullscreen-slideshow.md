---
id: tobias-richter-fullscreen-slideshow
name: "Tobias Richter Fullscreen Slideshow"
also_known_as: []
kinds: ["raster"]
extensions: ["pci"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Douglas Little"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Tobias Richter Fullscreen Slideshow"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tobiasRichterSlideshow"]
opened_by: "open tool"
status: researched
needs: []
---

# Tobias Richter Fullscreen Slideshow

Tobias Richter Fullscreen Slideshow is a format from the Atari ST. It was created by Douglas Little (aka dml) to be used for The Fantastic Art Of Tobias Richter, released for the Atari ST by The Pixel Twins in 1991. It was a precursor to the more general purpose format [PhotoChrome Screen](https://fileformats.archiveteam.org/wiki/PhotoChrome_Screen).

## How to recognise it

No signature. The file always has 115,648 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: two frames of 352 by 278, colours for each line |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL.

- [Atari-Forum Wiki: Overscan Interlaced](https://temlib.org/AtariForumWiki/index.php/Overscan_Interlaced_file_format): the sizes of the parts

## Samples

- [dexvert samples: tobiasRichterSlideshow](https://sembiance.com/fileFormatSamples/image/tobiasRichterSlideshow/)

## Original software

None recorded yet.

## Related formats

- [PhotoChrome](../p/photochrome.md): a later format by the same author

## Technical specification

Two pictures of 352x278 pixels are shown in turn, so that the eye mixes them. Each picture has its four bit planes one after another. After both pictures come the palettes: 16 colours for every line of each picture. From [RECOIL's `recoil.fu`, line 14120](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14120).

By the Atari-Forum Wiki, the files are packed as a whole with the Ice packer. Unpacked they have 115,648 bytes: 48,928 for the first picture, 48,928 for the second, and 8,896 for the colours of each.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Tobias_Richter_Fullscreen_Slideshow>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Tobias_Richter_Fullscreen_Slideshow), CC0
- [dexvert: `src/format/image/tobiasRichterSlideshow.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tobiasRichterSlideshow.js)
- [recoil: `recoil.fu` line 14120](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14120)
- [Atari-Forum Wiki: Overscan Interlaced](https://temlib.org/AtariForumWiki/index.php/Overscan_Interlaced_file_format)
