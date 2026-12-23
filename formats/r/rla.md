---
id: rla
name: "RLA"
also_known_as: []
kinds: ["raster"]
extensions: ["rla"]
mime_types: []
platforms: []
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "RLA"
  pronom: ["x-fmt/188"]
  wikidata: []
  loc: []
  dexvert: ["rla"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# RLA

RLA a raster image file format associated with the Advanced Visualizer animation software from Wavefront Technologies. It uses [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding) compression.

## How to recognise it

Names other tools give it: `Alias Wavefront Raster bitmap`, `Wavefront Raster Image :rla:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| SDSC Image Tool Wavefront Raster Image | not given | [x-fmt/188](https://pronom.nationalarchives.gov.uk/x-fmt/188) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| netpbm rlatopam | decodes the picture |
| OIIO | decodes the picture |
| imconv (SDSC) | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) (read-only)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "RLA"; read-only)

## Documentation

### More links

- [Wavefront RLA File Format Summary](https://www.fileformat.info/format/wavefrontrla/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [dexvert samples: rla](https://sembiance.com/fileFormatSamples/image/rla/)

## Original software

None recorded yet.

## Related formats

- [Alias PIX](../a/alias-pix.md): An independently-developed image format, but could be confused with RLA because both came to be associated with Alias|Wavefront.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

An RLA file begins with a 740 byte header, followed by a table of scan line offsets, followed by the pixel data.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RLA), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/rla.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rla.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 468
