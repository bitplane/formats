---
id: canon-raw-2
name: "Canon RAW 2"
also_known_as: ["CR2", "Canon Raw v2"]
kinds: ["camera raw"]
extensions: ["cr2"]
mime_types: ["image/x-canon-cr2"]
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
status: researched
needs: ["samples"]
---

# Canon RAW 2

Canon RAW 2 (CR2) is a raw image format used by Canon cameras. It replaced [CRW](https://fileformats.archiveteam.org/wiki/Camera_Image_File_Format), starting with the 20D, 350D/Digital Rebel Xt and 1D. It was replaced by [Canon RAW 3](https://fileformats.archiveteam.org/wiki/Canon_RAW_3).

## How to recognise it

The file starts like a TIFF file, `49 49 2A 00`, and has `CR` at offset 8 and the version at 10.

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

- [LibRaw](https://www.libraw.org/), a reader; its source is the most complete description that was read
- [libcraw2](https://github.com/lclevy/libcraw2) by Laurent Clévy: tools to look inside the files
- [PRONOM: fmt/592](https://pronom.nationalarchives.gov.uk/fmt/592)

## Samples

- [dexvert samples: cr2](https://sembiance.com/fileFormatSamples/image/cr2/)

## Original software

- The cameras write the format. Canon's own programs were not looked at for this page.

## Related formats

- [TIFF](../t/tiff.md): the format it is built on
- [CRW](../c/ciff-crw.md): the format before it
- [Canon CR3](../c/canon-cr3.md): the format after it

## Technical specification

From the ArchiveTeam wiki, checked where possible against LibRaw's source. The file is a TIFF file with four parts, called IFD0 to IFD3. The usual TIFF header has 8 bytes. After it come the letters `CR`, the version (2 and 0) and the place of IFD3, 4 bytes. IFD0 leads to the camera settings (Exif). IFD3 holds the values of the sensor.

These values are packed with the old [Lossless JPEG](../l/lossless-jpeg.md) method, as in [DNG](../d/dng.md). The JPEG header counts two values as one pixel, so the width it gives is half of the real one. Some cameras, such as the 350D, 5D and 30D, cut the picture into upright strips, stored one after the other. Tag `C640` in IFD3 has three numbers for this; the last two are the widths of the first strips and of the last one.

## Open questions and notes

- The date is from the wiki. It fits the first EOS-1D, but the EOS 20D, also named there, came out in 2004.
- Clévy's well-known description of the format is on a site that refuses automated readers, so it was not read.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Canon_RAW_2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Canon_RAW_2), CC0
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/cr2.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cr2.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 85
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- [libcraw2](https://github.com/lclevy/libcraw2)
