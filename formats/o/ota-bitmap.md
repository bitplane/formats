---
id: ota-bitmap
name: "OTA bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["otb"]
mime_types: []
platforms: ["Nokia phones"]
developers: []
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "OTA bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["otaBitmap"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# OTA bitmap

OTA bitmap (Nokia Over the Air Bitmap) is a raster image format intended for use with SMS text messages.

## How to recognise it

Names other tools give it: `Nokia OTA bitmap :otb:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| image-extras | reads and writes |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named OTB)

## Documentation

- [Smart Messaging Specification 3.0.0](http://www.csoft.co.uk/documents/sms3_0_0.pdf)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/OTA_bitmap)

## Samples

- [dexvert samples: otaBitmap](https://sembiance.com/fileFormatSamples/image/otaBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

In simplest form, files have a 4-byte header. The first byte is `0x00`, the second is the width, the third is the height, and the fourth is `0x01`. This defines an uncompressed bi-level image, with a maximum pixel dimension of 255.

If the first byte is not zero, the file begins with one or more bytes containing flags that extend the format. The only extension that appears to be fully defined is one that allows pixel dimensions up to 65535. Incompletely-defined extensions imply that the format could support grayscale and paletted images, compression, and simple animation.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OTA_bitmap), CC0
- [dexvert: `src/format/image/otaBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/otaBitmap.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 300
