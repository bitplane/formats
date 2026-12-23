---
id: sony-arw
name: "Sony ARW"
also_known_as: []
kinds: ["camera raw"]
extensions: ["arw"]
mime_types: []
platforms: []
developers: []
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "Sony ARW"
  pronom: ["fmt/191", "fmt/1127"]
  wikidata: []
  loc: []
  dexvert: ["arw"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Sony ARW

Sony ARW is a raw image format used by some Sony digital cameras. It is based on [TIFF](../t/tiff.md).

## How to recognise it

The subIFD of the first [TIFF](../t/tiff.md) IFD has Compression code 32767.

Names other tools give it: `Sony ARW RAW Image File`, `Sony digital camera RAW image`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Sony ARW RAW Image File | 1.x | [fmt/191](https://pronom.nationalarchives.gov.uk/fmt/191) |
| Sony ARW RAW Image File | 2.x | [fmt/1127](https://pronom.nationalarchives.gov.uk/fmt/1127) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |
| darktable_cli | separate converter |
| ImageMagick (via dexvert) | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [Cameras and Digital Image Sensors](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

## Documentation

### More links

- [ExifTool: Sony Tags](https://exiftool.org/TagNames/Sony.html) (MakerNote info)

## Samples

- [Sony A500 Review](http://www.photographyblog.com/reviews/sony_a500_review/sample_images/) → Sample RAW Images
- [Sony NEX-5 Review](http://www.photographyblog.com/reviews/sony_nex_5_review/sample_images/) → Sample RAW Images
- [Sony A7 Review](http://www.imaging-resource.com/camera-reviews/sony/a7/sony-a7GALLERY.HTM)
- [A57 Sample files](https://github.com/thorsted/digicam_corpus/tree/master/Sony/SLT-A57)
- [dexvert samples: arw](https://sembiance.com/fileFormatSamples/image/arw/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Apparently, there are two main [TIFF](../t/tiff.md) IFDs, containing reduced-size images. The full-resolution image is in a subIFD of the first IFD. There is also an [Exif](https://fileformats.archiveteam.org/wiki/Exif) IFD, with a [MakerNote](https://fileformats.archiveteam.org/wiki/MakerNote).

## Open questions and notes

- raw-pillow-opener no longer counts: Pillow's own page says it needs a rawpy version that cannot be installed on supported Python versions

## Sources

- Date: <https://en.wikipedia.org/wiki/Sony_Alpha_100>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sony_ARW), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/arw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/arw.js)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
