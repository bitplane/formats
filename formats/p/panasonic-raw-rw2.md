---
id: panasonic-raw-rw2
name: "Panasonic RAW/RW2"
also_known_as: []
kinds: ["camera raw"]
extensions: ["raw", "rw2", "rwl"]
mime_types: []
platforms: []
developers: []
first_released: "~2004"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Panasonic RAW/RW2"
  pronom: ["fmt/662"]
  wikidata: []
  loc: []
  dexvert: ["panasonicRaw"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Panasonic RAW/RW2

Panasonic RAW/RW2, also known as Leica RAW or RWL, is a [raw image format](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors) used by some Panasonic and Leica digital cameras. It can also be known by a camera-specific name such as Lumix RAW or Panasonic LX3 RAW.

Different cameras produce different versions of it, and at some point the .raw file extension was changed  to .rw2. The term Panasonic RAW might refer to just the .raw files, but more likely includes both .raw and .rw2.

## How to recognise it

Files begin with (hex) bytes `49 49 55 00`.

Names other tools give it: `Panasonic RAW image`, `Panasonic Raw`, `Leica RAW image`, `image/x-panasonic-rw2`, `deark: tiff (Panasonic RAW/RW2)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Panasonic Raw | not given | [fmt/662](https://pronom.nationalarchives.gov.uk/fmt/662) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |
| abydosconvert | decodes the picture |
| darktable_cli | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [Cameras and Digital Image Sensors](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

## Documentation

### More links

- [ExifTool: PanasonicRaw Tags](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PanasonicRaw.html)
- [libopenraw: Panasonic RAW and RW2](https://libopenraw.pages.freedesktop.org/formats/rw2/)

## Samples

- [Panasonic Lumix DMC-LX3 Review](http://www.photographyblog.com/reviews_panasonic_lumix_dmc_lx3_3.php) → RAW Format
- [Leica D-Lux 5 Titanium Review](http://www.photographyblog.com/reviews/leica_d_lux_5_titanium_review/sample_images/) → Sample RAW Images
- [RAW-Samples: Panasonic](http://www.rawsamples.ch/index.php/en/panasonic)
- [RAW-Samples: Leica](http://www.rawsamples.ch/index.php/en/leica)
- <http://digikam3rdparty.free.fr/TEST_IMAGES/RAW/HORIZONTAL/> (*.RAW, *.RW2)
- <http://digikam3rdparty.free.fr/TEST_IMAGES/RAW/VERTICAL/> (*.RAW)
- [dexvert samples: panasonicRaw](https://sembiance.com/fileFormatSamples/image/panasonicRaw/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

The format is [TIFF](../t/tiff.md)-like, but with a different file signature, and some different tag numbers.

The Leica version of it contains a [MakerNote](https://fileformats.archiveteam.org/wiki/MakerNote) that begins with `"LEICA" 0x00 0x00 0x00`.

## Open questions and notes

- raw-pillow-opener no longer counts: Pillow's own page says it needs a rawpy version that cannot be installed on supported Python versions

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Panasonic_RAW/RW2), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/panasonicRaw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/panasonicRaw.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 331
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
