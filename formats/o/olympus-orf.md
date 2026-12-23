---
id: olympus-orf
name: "Olympus ORF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["orf"]
mime_types: []
platforms: []
developers: ["Olympus Corporation"]
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Olympus ORF"
  pronom: ["fmt/668"]
  wikidata: ["Q7072922"]
  loc: []
  dexvert: ["orf"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Olympus ORF

ORF, or Olympus RAW, is a raw image format produced by Olympus digital cameras.

## How to recognise it

Files begin with signature bytes `49 49 52 4f` ("IIRO"), `4d 4d 4f 52` ("MMOR"), or `49 49 52 53` ("IIRS").

Names other tools give it: `Olympus RAW`, `Olympus ORF raw image data`, `Olympus digital camera RAW image`, `image/x-olympus-orf`, `deark: tiff (Olympus RAW)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Olympus RAW | not given | [fmt/668](https://pronom.nationalarchives.gov.uk/fmt/668) |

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

- Refer to [Cameras and Digital Image Sensors: Software](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors)

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/ORF_format)
- [libopenraw wiki: Olympus ORF](http://libopenraw.freedesktop.org/wiki/Olympus_ORF/)
- [ExifTool: Olympus Tags](https://exiftool.org/TagNames/Olympus.html)

## Samples

- [RAW-Samples: Olympus](http://www.rawsamples.ch/index.php/en/olympus)
- <http://digikam3rdparty.free.fr/TEST_IMAGES/RAW/> → .../*.orf
- [Olympus OM-D E-M1 Photos](http://www.photographyblog.com/previews/olympus_om_d_e_m1_photos/) → Olympus OM-D E-M1 RAW Images
- [Olympus OM-D E-M5 Review](http://www.photographyblog.com/reviews/olympus_om_d_e_m5_review/sample_images/) → Sample RAW Images
- [Sample files from C-5050](https://github.com/thorsted/digicam_corpus/tree/master/Olympus/C-5050)
- [dexvert samples: orf](https://sembiance.com/fileFormatSamples/image/orf/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

The format is [TIFF](../t/tiff.md)-like, but with a different file signature. The full-size image is in the first IFD. There is also [Exif](https://fileformats.archiveteam.org/wiki/Exif) data, with a [MakerNote](https://fileformats.archiveteam.org/wiki/MakerNote).

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Olympus_ORF), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/orf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/orf.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 305
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
