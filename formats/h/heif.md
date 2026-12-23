---
id: heif
name: "HEIF"
also_known_as: ["HEIF image sequence", "HEIC"]
kinds: ["raster", "animation"]
extensions: ["heic", "heif", "heics", "heifs"]
mime_types: ["image/heic", "image/heif", "image/heic-sequence", "image/heif-sequence"]
platforms: []
developers: ["MPEG"]
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: "HEIF"
  pronom: ["fmt/1101"]
  wikidata: ["Q24907733"]
  loc: ["fdd000525", "fdd000526"]
  dexvert: ["heic"]
opened_by: "library"
status: researched
needs: []
---

# HEIF

HEIF (High Efficiency Image File Format) is the lossy image and animation format defined by [MPEG-H](https://fileformats.archiveteam.org/wiki/MPEG-H) Part 12 (ISO/IEC 23008-12). It is based on [ISO-BMFF](https://fileformats.archiveteam.org/wiki/ISO_Base_Media_File_Format), and supports arbitrary colorspaces, codecs, and compositing of images, with [HEVC](https://fileformats.archiveteam.org/wiki/HEVC), [AVC](https://fileformats.archiveteam.org/wiki/H.264), and [JPEG](../j/jpeg.md) being defined in the initial spec. HEIC is a container format for HEIF images.

## How to recognise it

Based on source code and sample files, it usually uses the [brands](https://fileformats.archiveteam.org/wiki/Boxes/atoms_format) `mif1` and `heic`. Some files may use other brands, such as `msf1` and `heix`.

Names other tools give it: `HEIF bitmap`, `High Efficiency Image File Format`, `ISO Media, HEIF Image`, `image/heif`, `deark: bmff`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| High Efficiency Image File Format | not given | [fmt/1101](https://pronom.nationalarchives.gov.uk/fmt/1101) |

HEIF is a container. The extension says how the picture inside is packed: `.heic` is HEVC. See also [AVIF](../a/avif.md) (AV1), [AVCI](../a/avci-avc-still-in-heif.md) (AVC) and [HEJ2](../h/hej2-jpeg-2000-in-heif.md) (JPEG 2000).

### Image sequences

A HEIF file can hold a series of pictures, such as an animation or a burst of photos, packed together like a film. The extensions are `.heics` and `.heifs`, and the MIME types `image/heic-sequence` and `image/heif-sequence` (Wikipedia).

libheif reads and writes sequences, also with transparency ([notes](https://github.com/strukturag/libheif/wiki/Reading-and-Writing-Sequences)). ImageMagick opens them only as a HEIF file and may ignore the rest.

## What opens it

| Program | What it does |
|---|---|
| [pillow-heif](https://pypi.org/project/pillow-heif/), [pi-heif](https://pypi.org/project/pi-heif/), [heif-image-plugin](https://pypi.org/project/heif-image-plugin/) (Pillow plugins) | reads and writes |
| ImageMagick | reads and writes, with conditions |
| [libheif](https://github.com/strukturag/libheif) | reads and writes; many other programs use it |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| iconvert | separate converter |
| GIMP | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [abydos](http://snisurset.net/code/abydos/)
- [CopyTrans HEIC](https://www.copytrans.net/copytransheic/)
- [avif2png](https://github.com/Xelitan/avif2png) - simple command line converter
- [AVIF/HEIC converter](https://xelitan.com/convert-avif-heic-to-jpg) - free, on-line converter for AVIF and HEIC images, no ads, no registration

## Documentation

### More links

- [High Efficiency Image File Format](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format)
- [HEIF information from the MPEG website](http://mpeg.chiariglione.org/standards/mpeg-h/image-file-format)
- [What is the HEIF (or HEIC) Image Format?](https://www.howtogeek.com/345314/what-is-the-heif-or-heic-image-format/)
- [HEIF information from Nokia Technologies](https://nokiatech.github.io/heif/)
- [ISO/IEC 23008-12](https://www.iso.org/standard/66067.html) (not free to download)
- [How Apple is squeezing more photos into your iPhone](https://www.cnet.com/news/apple-ios-boosts-heif-photos-over-jpeg-wwdc/)
- [Apple HEIC vs. students](https://madfileformatscience.garymcgath.com/2020/05/22/apple-heic-vs-students/)

See also [MPEG-H](https://fileformats.archiveteam.org/wiki/MPEG-H).
- [libheif: sequences](https://github.com/strukturag/libheif/wiki/Reading-and-Writing-Sequences)
- [Wikipedia](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format)

## Samples

- Some of the links in [this forum post](https://newsgroup.xnview.com/viewtopic.php?f=60&t=32568#p129428) might still work
- [iPhone XR sample images](https://github.com/thorsted/digicam_corpus/tree/master/Apple/iPhone%20XR)
- <https://nokiatech.github.io/heif/examples.html>
- [dexvert samples: heic](https://sembiance.com/fileFormatSamples/image/heic/)

## Original software

- [libheif](https://github.com/strukturag/libheif), open source; writes the format

## Related formats

- [AVIF](../a/avif.md): the same container with AV1, also for sequences
- [HEVC](https://fileformats.archiveteam.org/wiki/HEVC)
- [MIAF](../m/miaf.md)
- [BPG](../b/bpg.md)
- [JPEG AI](../j/jpeg-ai.md): can use the same container

## Technical specification

A list of boxes, each with a length and a 4-letter name, as in MP4. One box lists the pictures in the file and another tells their size, colours and rotation. Large pictures are often made of square tiles: Apple uses 512 by 512 pixels (Wikipedia).

### Image sequences

The same boxes, with a film track in place of single pictures. A picture can use parts of the one before it, which makes the file smaller (Wikipedia).

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: High Efficiency Image File Format](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format) (standard finished in 2015; Apple used it from 2017)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HEIF), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/heic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/heic.js)
- [libheif](https://github.com/strukturag/libheif)
- Date of Image sequences: <https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format>
- [Wikipedia: High Efficiency Image File Format](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format)
