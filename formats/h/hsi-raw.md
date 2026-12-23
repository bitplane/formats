---
id: hsi-raw
name: "HSI Raw"
also_known_as: []
kinds: ["raster"]
extensions: ["raw", "hst"]
mime_types: []
platforms: []
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "HSI Raw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hsiRaw"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# HSI Raw

HSI Raw is a simple raster image format associated with the [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) software from Handmade Software. Images are usually uncompressed, and either 8-bit palette color, or 24-bit truecolor. Other image types, and [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) compression, are possible, but are not documented.

The Image Alchemy documentation states that "HSI Raw format was originally intended as an internal format to Image Alchemy."

HSI presumably stands for "Handmade Software Inc."

## How to recognise it

Files begin with ASCII "`mhwanh`".

Names other tools give it: `HSI Raw bitmap`, `deark: hsiraw`, `HSI Raw :hsi:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: 24-bit and paletted pictures; other kinds refused |
| XnView | named in its format list, depth unknown |
| imageAlchemy (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)
- [deark](https://entropymine.com/deark/)

## Documentation

Refer to the [Image Alchemy documentation](https://fileformats.archiveteam.org/wiki/Image_Alchemy), Appendix F.

## Samples

- [dexvert samples: hsiRaw](https://sembiance.com/fileFormatSamples/image/hsiRaw/)

## Original software

None recorded yet.

## Related formats

- [MPlayer bitmap font](https://fileformats.archiveteam.org/wiki/MPlayer_bitmap_font)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Notes

HSI Raw is a full-fledged image format, not a [raw bitmap](../r/raw-bitmap.md) format. Note that Image Alchemy also supports raw bitmap formats (which might also use the .raw file extension), in conjunction with its [BIF](../b/bif-image-alchemy.md) description format.

The .hst file extension is used by Image Alchemy when it generates a (picture of a) histogram of another image.

[MPlayer bitmap font](https://fileformats.archiveteam.org/wiki/MPlayer_bitmap_font) format uses an extension of HSI Raw, to support images wider than 65535 pixels. The origin of this extension is unknown.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HSI_Raw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HSI_Raw), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 186
- [dexvert: `src/format/image/hsiRaw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hsiRaw.js)
