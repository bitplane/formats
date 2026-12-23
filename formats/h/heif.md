---
id: heif
name: "HEIF"
also_known_as: []
kinds: ["raster"]
extensions: ["heic", "heif"]
mime_types: ["image/heic", "image/heif"]
platforms: []
developers: []
first_released: "2017"
date_basis: "sourced"
registry_ids:
  just_solve: "HEIF"
  pronom: ["fmt/1101"]
  wikidata: ["Q24907733"]
  loc: ["fdd000525", "fdd000526"]
  dexvert: ["heic"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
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

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads and writes |
| ImageMagick | reads and writes, with conditions |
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

## Samples

- Some of the links in [this forum post](https://newsgroup.xnview.com/viewtopic.php?f=60&t=32568#p129428) might still work
- [iPhone XR sample images](https://github.com/thorsted/digicam_corpus/tree/master/Apple/iPhone%20XR)
- <https://nokiatech.github.io/heif/examples.html>
- [dexvert samples: heic](https://sembiance.com/fileFormatSamples/image/heic/)

## Original software

None recorded yet.

## Related formats

- [AVIF](../a/avif.md)
- [HEVC](https://fileformats.archiveteam.org/wiki/HEVC)
- [MIAF](../m/miaf.md)
- [BPG](../b/bpg.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The standard defines:
- A still image ("image collection") container format, with brand `mif1`.
- An animated image ("image sequence") container format, with brand `msf1`.
- An image compression scheme, with brand `heic`, based on [HEVC](https://fileformats.archiveteam.org/wiki/HEVC).
- Various other compression schemes, including [AVC](https://fileformats.archiveteam.org/wiki/H.264) and [JPEG](../j/jpeg.md).
- Compositing and layering of multiple images, including transparency.

The file extension .heic typically denotes single still images using [HEVC](https://fileformats.archiveteam.org/wiki/HEVC) in 8- or 10-bit. .heif may include any of the wider features.

The "HEIC" variation is used by some versions of Apple's iOS, when "High Efficiency" is selected as the storage option. (The alternative, "Most Compatible", uses [JPEG](../j/jpeg.md).)

### Libraries

- [Nokia Technologies HEIF Reader/Writer Engine](https://github.com/nokiatech/heif)
- [libheif](https://github.com/strukturag/libheif)
- [Unit for Delphi/Free Pascal/Lazarus](https://github.com/Xelitan/AVIF-and-HEIC-for-Delphi-Lazarus) - reads and writes AVIF and HEIC images

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HEIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HEIF), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/heic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/heic.js)
