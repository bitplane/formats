---
id: qdv-giffer
name: "QDV (Giffer)"
also_known_as: []
kinds: ["raster"]
extensions: ["qdv"]
mime_types: []
platforms: ["Macintosh"]
developers: []
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "QDV (Giffer)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gifferQDV"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# QDV (Giffer)

QDV is a raster image format associated with Giffer, an image viewer for Macintosh developed by Steve Blackstock.

According to the documentation, "QDV format is a simple color image storage format I [Stephen Blackstock] developed which does not use compression. You normally won't ever need to use it."

## How to recognise it

Names other tools give it: `deark: qdv`, `Qdv :qdv:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: "based on reverse engineering, and may be incorrect or incomplete" |
| XnView | named in its format list, depth unknown |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |
| imageAlchemy (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Giffer
  - [GIFER112.CPT](http://cd.textfiles.com/garbo/MAC/GIF/GIFER112.CPT)
  - [GIFFER.HQX](http://cd.textfiles.com/gifsgalore/VIEWERS/MAC/GIFFER.HQX)
  - [GIFFER.SEA](http://cd.textfiles.com/bestofbus/VIEWERS/MACVIEW/GIFFER.SEA)
  - [GIFFER.SIT](http://cd.textfiles.com/carousel344/MACTOSH/APPL/GIFFER.SIT)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Might only support files with exactly 256 colors.)
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [dexvert samples: gifferQDV](https://sembiance.com/fileFormatSamples/image/gifferQDV/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Some lists include an image format called "QDV (Random Dot Software)". It is not clear whether that is a distinct format, or even whether it exists at all. See [QDV (Random Dot Software)](../q/qdv-random-dot-software.md) for more information.

Other programs named "Giffer" exist, such as 
[this one](https://itunes.apple.com/us/app/giffer-animated-gif-maker-app/id416952536) by Taber Buhl, and [this one](http://cd.textfiles.com/crawlycrypt2/graphics/giffer/) by Eric Gisin.

### Format details

QDV appears to have a 5-byte header with no signature, followed by the palette, followed by the image data (always 1 byte/pixel?).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/QDV_(Giffer)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QDV_(Giffer)), CC0
- [dexvert: `src/format/image/gifferQDV.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gifferQDV.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 378
