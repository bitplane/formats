---
id: samsung-srw
name: "Samsung SRW"
also_known_as: []
kinds: ["camera raw"]
extensions: ["srw"]
mime_types: []
platforms: []
developers: []
first_released: "<=2010"
date_basis: "sourced"
registry_ids:
  just_solve: "Samsung SRW"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification", "samples"]
---

# Samsung SRW

Samsung SRW is a raw image format used by some Samsung digital cameras. It is based on [TIFF](../t/tiff.md).

## How to recognise it

One of the subIFDs of the first [TIFF](../t/tiff.md) IFD has Compression code 32770 (or maybe 32772?).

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

- Refer to [Cameras and Digital Image Sensors](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

## Documentation

### More links

- [ExifTool: Samsung Tags](https://exiftool.org/TagNames/Samsung.html) (MakerNote info)
- Metadata Madness: [Stupid Samsung SRW](http://metadatamadness.blogspot.com/2010/03/stupid-samsung-srw.html) · [Dirty Rat Bastards](http://metadatamadness.blogspot.com/2011/03/dirty-rat-bastards.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

The full-resolution image is in one of the subIFDs (the second of two?) of the first [TIFF](../t/tiff.md) IFD. SRW seem to be missing TIFF required ImageLength field.

### Sample Images

- [NX10 Sample SRW images](https://www.photographyblog.com/reviews/samsung_nx10_review#sample_images)
- [NX100 Sample SRW images](https://www.photographyblog.com/reviews/samsung_nx100_review#sample_images)
- [NX200 Sample SRW images](https://www.photographyblog.com/reviews/samsung_nx200_review#sample_images)
- [NX300 Sample SRW images](https://www.photographyblog.com/reviews/samsung_nx300_review#sample_images)

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Samsung_SRW>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Samsung_SRW), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
