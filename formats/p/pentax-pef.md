---
id: pentax-pef
name: "Pentax PEF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["pef", "ptx"]
mime_types: ["image/x-pentax-pef", "image/x-ptx"]
platforms: []
developers: []
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "Pentax PEF"
  pronom: ["fmt/1781"]
  wikidata: ["Q3964876"]
  loc: []
  dexvert: ["pentaxRaw"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Pentax PEF

Pentax PEF (or Pentax RAW) is a [raw image format](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors) associated with Pentax digital cameras. It is based on [TIFF](../t/tiff.md).

## How to recognise it

If, in the first [TIFF](../t/tiff.md) IFD, the Make or Model tag has a value that begins with "PENTAX", or the Compression code is 65535, it's probably a PEF file. The MakerNote values for most Pentax PEF files begin with the ASCII "`AOC MM`".

Names other tools give it: `Pentax RAW image`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Pentax PEF Image File | not given | [fmt/1781](https://pronom.nationalarchives.gov.uk/fmt/1781) |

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

- [ExifTool: Pentax Tags](https://exiftool.org/TagNames/Pentax.html)
- [Pentax MakerNote Values](https://exiftool.org/makernote_types.html#Pentax)

## Samples

- <http://www.pfpho.com/k5review/raw/> → *.PEF
- [Pentax K-5 Review](http://www.photographyblog.com/reviews/pentax_k5_review/sample_images/) → Sample RAW Images
- [Pentax K20D Review](http://www.photographyblog.com/reviews_pentax_k20d_3.php) → RAW format
- [RAW-Samples: Pentax](http://www.rawsamples.ch/index.php/en/pentax)
- <http://digikam3rdparty.free.fr/TEST_IMAGES/RAW/> → .../*.pef
- <http://digikam3rdparty.free.fr/TEST_IMAGES/HDR/> → *.pef
- [Pentax *ist DL Samples](https://github.com/thorsted/digicam_corpus/tree/master/Pentax/*ist%20DL)
- [dexvert samples: pentaxRaw](https://sembiance.com/fileFormatSamples/image/pentaxRaw/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Pentax_*ist_D>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pentax_PEF), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/pentaxRaw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pentaxRaw.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 333
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
