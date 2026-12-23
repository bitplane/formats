---
id: photochrome
name: "PhotoChrome"
also_known_as: []
kinds: ["raster"]
extensions: ["pcs"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PhotoChrome"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["photoChrome"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# PhotoChrome

PhotoChrome (or PhotoChrome Screen) is a raster image file format used on Atari ST computers. It is associated with the PhotoChrome image viewer and converter software by Douglas Little. Later versions of PhotoChrome, from version 5, can only encode images and doesn't include a viewer.

## How to recognise it

Files start with bytes `01 40 00 c8` (representing the width and height).

Names other tools give it: `PhotoChrome bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: packed picture, one or two frames, ST and STE colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [PhotoChrome](http://www.page6.org/st_lib/standard/st0788.php)

## Documentation

### More links

- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=Photochrome)

- [PhotoChrome homepage](http://www.leonik.net/dml/sec_pcs.py)

## Samples

- <http://cd.textfiles.com/suzybatari2/pcs/>
- <http://samples.libav.org/image-samples/atarist/photochrome/>
- [RECOIL sample files](http://recoil.sourceforge.net/examples.zip) → PAROT2.PCS, TIGER.PCS
- [PhotoChrome](http://www.page6.org/st_lib/standard/st0788.php) → BAY2.PCS, BETTY.PCS
- [dexvert samples: photoChrome](https://sembiance.com/fileFormatSamples/image/photoChrome/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a 6-byte fixed header. It is followed by several segments containing the palette and pixel data, which are [RLE-compressed](https://fileformats.archiveteam.org/wiki/Run-length_encoding).

The image dimensions are always 320×200 pixels, but the first row is typically not used (apparently due to hardware limitations), making them effectively 320×199.

Some PhotoChrome files contain two separate images. On an actual Atari ST computer, the viewer would be expected to average them together using temporal dithering, to simulate more colors than the computer could actually display.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PhotoChrome), CC0
- [dexvert: `src/format/image/photoChrome.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/photoChrome.js)
- [recoil: `recoil.fu` line 14160](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14160)
