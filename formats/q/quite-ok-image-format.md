---
id: quite-ok-image-format
name: "Quite OK Image Format"
also_known_as: []
kinds: ["raster"]
extensions: ["qoi"]
mime_types: []
platforms: []
developers: ["Dominic Szablewski"]
first_released: "2021"
date_basis: "sourced"
registry_ids:
  just_solve: "Quite OK Image Format"
  pronom: []
  wikidata: ["Q111843814"]
  loc: []
  dexvert: ["quiteOK"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Quite OK Image Format

Quite OK Image Format (QOI) is a raster image file format. It was developed by Dominic Szablewski.

Its compression scheme ([RLE](https://fileformats.archiveteam.org/wiki/run-length_encoding) with some bells and whistles) is designed to be faster and simpler than that of formats like [PNG](../p/png.md), while having a file size that is only moderately larger.

## How to recognise it

Files begin with ASCII "`qoif`".

Names other tools give it: `Quite OK Image Format bitmap`, `image/qoi`, `piped qoi sequence (qoi_pipe)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| netpbm qoitopam | decodes the picture |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Reference software at GitHub](https://github.com/phoboslab/qoi)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) (qoiff; read-only)

## Documentation

- [The Quite OK Image Format Specification](https://qoiformat.org/qoi-specification.pdf)
- [qoi.h](https://github.com/phoboslab/qoi/blob/master/qoi.h), "Data Format" section

### More links

- [Website](https://qoiformat.org/)
- [Announcement](https://phoboslab.org/log/2021/11/qoi-fast-lossless-image-compression)

## Samples

- [dexvert samples: quiteOK](https://sembiance.com/fileFormatSamples/image/quiteOK/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Quite_OK_Image_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Quite_OK_Image_Format), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/quiteOK.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/quiteOK.js)
