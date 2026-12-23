---
id: canon-raw-2
name: "Canon RAW 2"
also_known_as: []
kinds: ["camera raw"]
extensions: ["cr2"]
mime_types: []
platforms: []
developers: ["Canon Inc."]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "Canon RAW 2"
  pronom: ["fmt/592"]
  wikidata: ["Q27866048"]
  loc: []
  dexvert: ["cr2"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Canon RAW 2

Canon RAW 2 (CR2) is a raw image format used by Canon cameras. It replaced [CRW](https://fileformats.archiveteam.org/wiki/Camera_Image_File_Format), starting with the 20D, 350D/Digital Rebel Xt and 1D. It was replaced by [Canon RAW 3](https://fileformats.archiveteam.org/wiki/Canon_RAW_3).

## How to recognise it

Names other tools give it: `Canon RAW 2 format`, `Canon CR2 raw image data`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Canon RAW | 2.0 | [fmt/592](https://pronom.nationalarchives.gov.uk/fmt/592) |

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

## Documentation

None found yet.

## Samples

- [dexvert samples: cr2](https://sembiance.com/fileFormatSamples/image/cr2/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Organization

Canon CR2 files are TIFF files. All is organised in a TIFF / IFD file.

On of the differentiation with the CR2 files is that they have a header before the IFD0. This does not violate the TIFF spec. 

| offset | length | description |
|---|---|---|
| 0 | 8 | TIFF header |
| 8 | 2 | literal 'CR' |
| 10 | 1 | major version (2) |
| 11 | 1 | minor version (0) |
| 12 | 4 | (long) for the offset of the IFD3 that contain the RAW data. (in the TIFF byte order) |

Exif is attached to the ExifIFD of IFD0. The CFA data is in IFD3.

### Compression

Canon CR2 files use the old original [Lossless JPEG](../l/lossless-jpeg.md) standard for the RAW data. The same used by [Adobe DNG](../d/dng.md).

Source: <http://www.adobeforums.com/cgi-bin/webx/.3bc36454/0> (link dead)

The width dimension specified in the JPEG stream is actually half the reality because it takes into account 2 channels per sample (the dimension of the CFA pattern).

350D, 5D and 30D files have a different layout. IFD3 (where the CFA is located) has the tag 0xc640 that contains 3 SHORT. 1, x, y. x is the number of column of the first "slice" of the image, y is for the second "slice". I don't know what the 1 mean.

The slicing means that the output scanlines have to be reorganised as they are shorter to have a top -> bottom then left -> right, a bit like columns of text. (TODO: do a nice diagram)

### Modified files

Apparently Canon's proprietary software modifies the RAW file. Other proprietary software seems to choke on said modified files (https://web.archive.org/web/20150512011452/http://www.prophotohome.com/forum/raw-photo-processing-software-technique/62864-cr2-raws-converted-dpp-won-t-open-aperture.html).

ExifTool has some info:
- <http://www.cpanforum.com/threads/1055>
- <http://www.cpanforum.com/threads/5170>

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Canon_RAW_2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Canon_RAW_2), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/cr2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cr2.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 85
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
