---
id: flashpix
name: "FlashPix"
also_known_as: []
kinds: ["raster"]
extensions: ["fpx"]
mime_types: ["image/vnd.fpx"]
platforms: []
developers: ["Eastman Kodak"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "FlashPix"
  pronom: ["x-fmt/56"]
  wikidata: []
  loc: []
  dexvert: ["fpx"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# FlashPix

Kodak FlashPix (FPX) is a complex raster image file format intended for use with photographic images. It was developed by Eastman Kodak, in collaboration with Hewlett-Packard, Live Picture, and Microsoft. It is based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format.

A FlashPix file contains either a single image, or multiple representations of the same image at different resolutions.

The format is tile-oriented. A tile may use [JPEG](../j/jpeg.md) compression, or be uncompressed. There is also a scheme to efficiently encode tiles whose pixels are all the same color.

## How to recognise it

- Macintosh file type: `FPix`

Names other tools give it: `Kodak FlashPix bitmap`, `image/vnd.fpx`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Kodak FlashPix Image | not given | [x-fmt/56](https://pronom.nationalarchives.gov.uk/x-fmt/56) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads, with conditions |
| ImageMagick | reads and writes, with conditions |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | needs a closed or Windows-only part |
| photoDraw (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- Flashpix OpenSource Toolkit (libfpx): [ImageMagick delegates](http://www.imagemagick.org/download/delegates/) → libfpx-*
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [FlashPix Format Specification Version 1.0](http://graphcomp.com/info/specs/livepicture/fpx.pdf)
- [FlashPix Format Specification Version 1.0.2](https://web.archive.org/web/20030717200315/<http://www.ee.sunysb.edu:80/~cvl/ese558/sp2001/refdocs/FPX_SPEC.PDF)>

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/FlashPix)
- [FlashPix Whitepaper 1996](https://www.w3.org/Graphics/FlashPix/FPwhite.pdf)
- [Kodak FlashPix Home (archived)](https://web.archive.org/web/19970319181242/<http://www2.kodak.com/drgHome/productsTechnologies/FPX.shtml)>
- [Kodak FlashPix Digital Learning Center (archived)](https://web.archive.org/web/19991013131517/<http://kodak.com/US/en/digital/flashPix/flashPixHome.shtml)>
- [FlashPix Interoperability Test Suite User's Manual](https://archive.org/details/manualzilla-id-5857833/mode/2up)
- [ExifTool FlashPix Tags](https://exiftool.org/TagNames/FlashPix.html)

## Samples

- [PerlMagick test files](https://github.com/ImageMagick/ImageMagick6/tree/master/PerlMagick/t/fpx)
- [Live Pix Special Edition - Windows95+](https://archive.org/details/Live_Pix_Special_Edition_-_Windows95) → LIVEPIX.iso → .../*.FPX
- [Looney Tunes Photo Fun](https://archive.org/details/LooneyTunesPhotoFun) → LooneyTunesPhotoFun.iso → Photos/.../*.FPX
- [Kodak Samples FPX files](https://archive.org/download/kodak-cd-master/CD%20Master.rar/)
- [Kodak DC260 Camera Samples](https://github.com/thorsted/digicam_corpus/tree/master/Kodak/DC260/DC260_01)
- [dexvert samples: fpx](https://sembiance.com/fileFormatSamples/image/fpx/)

## Original software

None recorded yet.

## Related formats

- The [Exif](https://fileformats.archiveteam.org/wiki/Exif) specification defines a way to store some of the data from a FlashPix file in an Exif-compliant [JPEG](../j/jpeg.md) file.
- [Kodak](https://fileformats.archiveteam.org/wiki/Kodak) KDC

## Technical specification

Not written yet.

## Open questions and notes

- Pillow reads plain, single-colour and JPEG tiles

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FlashPix>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FlashPix), CC0
- [dexvert: `src/format/image/fpx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fpx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 159
- [pillow: `src/PIL/FpxImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/FpxImagePlugin.py)
