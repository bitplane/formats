---
id: sony-arw
name: "Sony ARW"
also_known_as: []
kinds: ["camera raw"]
extensions: ["arw"]
mime_types: []
platforms: []
developers: ["Sony"]
first_released: "2006"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: "Sony ARW"
  pronom: ["fmt/191", "fmt/1127"]
  wikidata: []
  loc: []
  dexvert: ["arw"]
opened_by: "library"
status: researched
needs: []
---

# Sony ARW

The raw picture format of Sony's Alpha cameras. It first came with the DSLR-A100 of July 2006 and is based on [TIFF](../t/tiff.md). ARW probably stands for Alpha RAW.

## How to recognise it

The subIFD of the first [TIFF](../t/tiff.md) IFD has Compression code 32767.

Names other tools give it: `Sony ARW RAW Image File`, `Sony digital camera RAW image`.

## Versions and variants

| Version | First camera | What changed |
|---|---|---|
| 1.0 | A100, 2006 | 12 bits, not compressed |
| 2.0 | A700, 2007 | |
| 2.1 | A900, 2008 | adds a smaller kind that loses some detail (cRAW) |
| 2.3 | RX100, 2012 | 14 bits from the A99 on |
| 4.0 | A1, 2021 | adds compression that loses nothing |
| 5.0 | A9 III, 2023 | |
| 6.0 | A7 V, 2026 | |

A variant named ARQ came in 2017. It joins several shots that the camera takes with its sensor slightly moved. The table is from [Description of Sony RAW file formats](https://github.com/lclevy/sony_raw). PRONOM lists 1.x as [fmt/191](https://pronom.nationalarchives.gov.uk/fmt/191) and 2.x as [fmt/1127](https://pronom.nationalarchives.gov.uk/fmt/1127).

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads through LibRaw; no writing |
| LibRaw | reads all versions up to 6; no writing |
| darktable_cli | separate converter |
| ImageMagick (via dexvert) | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [Cameras and Digital Image Sensors](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

## Documentation

- [Description of Sony RAW file formats](https://github.com/lclevy/sony_raw): structure, versions and cameras

## Samples

- [Sony A500 Review](http://www.photographyblog.com/reviews/sony_a500_review/sample_images/) → Sample RAW Images
- [Sony NEX-5 Review](http://www.photographyblog.com/reviews/sony_nex_5_review/sample_images/) → Sample RAW Images
- [Sony A7 Review](http://www.imaging-resource.com/camera-reviews/sony/a7/sony-a7GALLERY.HTM)
- [A57 Sample files](https://github.com/thorsted/digicam_corpus/tree/master/Sony/SLT-A57)
- [dexvert samples: arw](https://sembiance.com/fileFormatSamples/image/arw/)

## Original software

None recorded yet.

## Related formats

- [Sony SRF](../s/sony-srf.md) and [SR2](../s/sony-sr2.md): the formats before it
- [TIFF](../t/tiff.md)

## Technical specification

What the ArchiveTeam wiki says:

### Format

Apparently, there are two main [TIFF](../t/tiff.md) IFDs, containing reduced-size images. The full-resolution image is in a subIFD of the first IFD. There is also an [Exif](https://fileformats.archiveteam.org/wiki/Exif) IFD, with a [MakerNote](https://fileformats.archiveteam.org/wiki/MakerNote).

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Sony_Alpha_100>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sony_ARW), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/arw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/arw.js)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- <https://github.com/lclevy/sony_raw>
