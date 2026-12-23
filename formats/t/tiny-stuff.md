---
id: tiny-stuff
name: "Tiny Stuff"
also_known_as: []
kinds: ["raster"]
extensions: ["tny", "tn1", "tn2", "tn3", "tn4"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Tiny Stuff"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tinyStuff"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Tiny Stuff

Tiny Stuff format (or Tiny format) is an [RLE-compressed](https://fileformats.archiveteam.org/wiki/Run-length_encoding) image format used on Atari ST computers. It is associated with a conversion utility (Tiny Stuff) and viewer (Tiny View) by David Mumper.

## How to recognise it

Names other tools give it: `Tiny Stuff format bitmap`, `deark: tinystuff`, `Tiny :tiny:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: control and value lists, three screen modes, with or without colour cycling |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tiny Stuff and Tiny View](http://cd.textfiles.com/atarilibrary/atari_cd01/PICS/PICS.40/)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [TINYST.DOC](http://cd.textfiles.com/atarilibrary/atari_cd01/PICS/PICS.40/TINYST.DOC)
- [Atari ST Graphics Formats File Format Summary](https://www.fileformat.info/format/atari/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [AtariForumWiki: Tiny file format](https://temlib.org/AtariForumWiki/index.php/Tiny_file_format)

### More links

- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=Tiny_Stuff)

## Samples

- <http://cd.textfiles.com/atarilibrary/atari_cd01/PICS/> ...
- <http://samples.libav.org/image-samples/atarist/tinystuff/>
- [ST Library](http://www.page6.org/st_lib/st_lib.htm) → [ST35](http://www.page6.org/st_lib/standard/st0035.php) (TNY, TN1), [CLIP3](http://www.page6.org/st_lib/clipart/clip3.php) (TNY, TN3), ...
- <http://cd.textfiles.com/806atari/701-800/738/> (TN4)
- [dexvert samples: tinyStuff](https://sembiance.com/fileFormatSamples/image/tinyStuff/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

The first byte of the file is a code indicating the image type. Palette color animation is optionally supported.

| Code | Dimensions | Colors | Animated | Filename extensions |
|---|---|---|---|---|
| 0 | 320×200 | 16 | No | .TNY, .TN1 |
| 1 | 640×200 | 4 | No | .TNY, .TN2 |
| 2 | 640×400 | 2 | No | .TNY, .TN3 |
| 3 | 320×200 | 16 | Yes | .TNY, .TN1, unofficially .TN4 |
| 4 | 640×200 | 4 | Yes | .TNY, .TN2, maybe .TN5 |
| 5 | 640×400 | 2 | Yes | .TNY, .TN3, maybe .TN6 |

Files consist of a 37-byte (if not animated) or 41-byte (if animated) header, followed by a "control" segment and a "data" segment which together form the compressed image data.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Tiny_Stuff), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 798
- [dexvert: `src/format/image/tinyStuff.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tinyStuff.js)
- [recoil: `recoil.fu` line 13292](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13292)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 445
