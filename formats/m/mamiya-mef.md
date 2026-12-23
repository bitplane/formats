---
id: mamiya-mef
name: "Mamiya MEF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["mef"]
mime_types: []
platforms: []
developers: ["Mamiya"]
first_released: "~2004"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Mamiya MEF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Mamiya MEF

Mamiya MEF is a [raw camera image format](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors) (or family of formats?) used by some Mamiya digital cameras.

It is sometimes known as Mamiya RAW, though this can also be a collective name for both MEF and [Leaf MOS](../l/leaf-mos.md).

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [Cameras and Digital Image Sensors: Software](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

## Documentation

None found yet.

## Samples

- <http://www.rawzor.com/downloads/samples2_original.zip> → MMFC0184.MEF
- [RAW-Samples: Mamiya](http://www.rawsamples.ch/index.php/en/mamiya)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

At least some MEF files use [DNG](../d/dng.md) format, or something similar to DNG. The first IFD (refer to [TIFF](../t/tiff.md)) contains a thumbnail image, and is expected to have three sub-IFDs. The first sub-IFD contains the full-resolution image, and the others contain reduced-resolution images.

There is also an [Exif](https://fileformats.archiveteam.org/wiki/Exif) IFD. It includes a [MakerNote](https://fileformats.archiveteam.org/wiki/MakerNote) with no signature, which appears to be an integrated or embedded IFD.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mamiya_MEF), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
