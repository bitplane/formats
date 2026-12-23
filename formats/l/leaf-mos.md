---
id: leaf-mos
name: "Leaf MOS"
also_known_as: []
kinds: ["camera raw"]
extensions: ["mos"]
mime_types: []
platforms: []
developers: []
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Leaf MOS"
  pronom: ["fmt/1063"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Leaf MOS

Leaf MOS (or Aptus MOS, Mamiya MOS, etc.) is a raw image format used by some Mamiya/Leaf/Aptus digital cameras.

It is sometimes considered, along with [Mamiya MEF](../m/mamiya-mef.md), to be a member of the family of formats called Mamiya RAW.

## How to recognise it

The first (and only?) TIFF IFD uses Compression type 99, and contains tag 34310.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Leaf Mosaic Raw Image | not given | [fmt/1063](https://pronom.nationalarchives.gov.uk/fmt/1063) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [Cameras and Digital Image Sensors: Software](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors)

## Documentation

None found yet.

## Samples

- [RAW-Samples: Aptus](http://www.rawsamples.ch/index.php/en/aptus)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

MOS is based on [TIFF](../t/tiff.md). The full-size image is in the first IFD, and uses [Lossless JPEG](../l/lossless-jpeg.md) compression.

MOS apparently uses a custom metadata format (stored in TIFF tag 34310), which uses the ASCII signature "`PKTS`".

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Leaf_MOS), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
