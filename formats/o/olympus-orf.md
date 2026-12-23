---
id: olympus-orf
name: "Olympus ORF"
also_known_as: ["Olympus Raw Format"]
kinds: ["camera raw"]
extensions: ["orf"]
mime_types: ["image/x-olympus-orf"]
platforms: []
developers: ["Olympus Corporation"]
first_released: "<=2000"
date_basis: "sourced; the Olympus E-10, whose files libopenraw describes, is from 2000"
registry_ids:
  just_solve: "Olympus ORF"
  pronom: ["fmt/668"]
  wikidata: ["Q7072922"]
  loc: []
  dexvert: ["orf"]
opened_by: "library"
status: researched
needs: ["versions"]
---

# Olympus ORF

Raw photos from Olympus digital cameras: the measurements of the sensor with the camera's settings, before they are made into a picture.

## How to recognise it

Begins with one of these, and is otherwise like a [TIFF](../t/tiff.md) file:

- `49 49 52 4F` ("IIRO")
- `49 49 52 53` ("IIRS")
- `4D 4D 4F 52` ("MMOR")

The extension is `.orf`.

Names other tools give it: `Olympus RAW`, `Olympus ORF raw image data`, `Olympus digital camera RAW image`, `image/x-olympus-orf`, `deark: tiff (Olympus RAW)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Olympus RAW | not given | [fmt/668](https://pronom.nationalarchives.gov.uk/fmt/668) |

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the pictures |
| ImageMagick | reads, with LibRaw or another program |
| darktable | reads |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Olympus.

- [Olympus ORF](https://libopenraw.freedesktop.org/formats/orf/), libopenraw: a short description
- [Olympus tags](https://exiftool.org/TagNames/Olympus.html), ExifTool
- [Wikipedia: ORF format](https://en.wikipedia.org/wiki/ORF_format)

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

- [TIFF](../t/tiff.md): the layout
- [Nikon NEF](../n/nikon-nef.md), [DNG](../d/dng.md): raw photos from other makers

## Technical specification

From libopenraw. The first directory has the raw data, and the second has a preview of 160×120. In some files the preview is only in Olympus's own notes (MakerNote). Files of the E-10 store the picture in several strips, and later ones in one.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Olympus_ORF), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/orf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/orf.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 305
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- Date: <https://en.wikipedia.org/wiki/Olympus_E-10> (the year of the camera)
- <https://libopenraw.freedesktop.org/formats/orf/>
- <https://en.wikipedia.org/wiki/ORF_format>
