---
id: iiq
name: "IIQ"
also_known_as: ["Phase One raw", "Phase One CAP"]
kinds: ["camera raw"]
extensions: ["iiq", "tif", "cap"]
mime_types: []
platforms: []
developers: ["Phase One"]
first_released: "~2004"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "IIQ"
  pronom: ["fmt/1061"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# IIQ

IIQ Raw is a proprietary raw image format developed by [Phase One](https://en.wikipedia.org/wiki/Phase_One_(company)). Structurally, an IIQ Raw image is a valid [TIFF](../t/tiff.md) image. The actual raw image content is embedded in a TIFF [MakerNote](https://fileformats.archiveteam.org/wiki/MakerNote) tag. Readers that cannot process the contents of this MakerNote tag will read a IIQ Raw image as a regular TIFF. However, such readers will only be able to read the TIFF-compatible image data (usually a lower-quality preview).

There are two variations on the format: a lossless IIQ Large format, and an IIQ Small format, which the [Phase One website describes as](https://help.phaseone.com/en/CO8/Output/File-formats/Capture-One-and-RAW.aspx) 'not 100% lossless'.

## How to recognise it

A TIFF file with `IIIICwaR` at offset 8 (TrID, from 15 files). ExifTool also recognises the format.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Phase One IIQ Raw Image | not given | [fmt/1061](https://pronom.nationalarchives.gov.uk/fmt/1061) |

### CAP

`.cap` is a raw picture from older Phase One camera backs. LibRaw reads it with the same code as other Phase One raw files, which begin like TIFF, with Phase One's own marks after the first eight bytes.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Capture One](https://en.wikipedia.org/wiki/Capture_One)
- See also [Cameras and Digital Image Sensors: Software](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors)

## Documentation

### More links

- [.TIF vs .IIQ](https://captureintegration.com/tif-vs-iiq/)
- [RAW and Output File Formats](https://help.phaseone.com/en/CO8/Output/File-formats/Capture-One-and-RAW.aspx) (Phase One website)
- [Phase One .IIQ raw files](http://u88.n24.queensu.ca/exiftool/forum/index.php?topic=3071.0) (thread in ExifTool forum)
- [IIQ RAW images / generic RAW support](http://www.multipole.org/discourse-server/viewtopic.php?t=26495) (thread in ImageMagick forum)
- [Phase One Tags](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PhaseOne.html)
- [LibRaw: supported cameras](https://www.libraw.org/supported-cameras)

## Samples

- [PhaseOne.iiq](https://sourceforge.net/p/exiftool/code/ci/master/tree/t/images/PhaseOne.iiq) - Test image from Exiftool repository

## Original software

- [Capture One for the Mac](https://archive.org/details/capture-one-mac), versions 3.7.9 to 15, disk images

## Related formats

- [Enhanced Image Package](../e/enhanced-image-package.md): a ZIP package that holds an IIQ file and its settings
- [TIFF](../t/tiff.md): the outer form

## Technical specification

A TIFF file. The real picture is in the camera maker's own field (MakerNote). A program that does not know it shows only a smaller picture (ArchiveTeam wiki).

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IIQ), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Intelligent Image Quality - Phase One RAW image)
- [libraw: `src/metadata/identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp)
- <https://www.libraw.org/supported-cameras>
