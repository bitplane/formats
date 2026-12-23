---
id: quite-ok-image-format
name: "Quite OK Image Format"
also_known_as: ["QOI"]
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
status: researched
needs: []
---

# Quite OK Image Format

A simple format for lossless colour pictures, made by Dominic Szablewski. It is much faster to read and write than [PNG](../p/png.md), and the files are a little larger.

## How to recognise it

Files begin with ASCII "`qoif`".

Names other tools give it: `Quite OK Image Format bitmap`, `image/qoi`, `piped qoi sequence (qoi_pipe)`.

## Versions and variants

There is only one.

## What opens it

| Program | What it does |
|---|---|
| [qoi.h](https://github.com/phoboslab/qoi) (C) | the owner's own library; reads and writes |
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| Netpbm | `qoitopam` decodes the picture |
| FFmpeg | decodes the picture |
| wuimg | decodes the picture |
| [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) | `qoiff` reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Quite OK Image Format specification](https://qoiformat.org/qoi-specification.pdf), one page
- [Website](https://qoiformat.org/)
- [`qoi.h`](https://github.com/phoboslab/qoi/blob/master/qoi.h), section "Data Format"
- [Announcement](https://phoboslab.org/log/2021/11/qoi-fast-lossless-image-compression), 24 November 2021

## Samples

- [dexvert samples: quiteOK](https://sembiance.com/fileFormatSamples/image/quiteOK/)
- [Test images](https://qoiformat.org/), on the format's website: a ZIP file with the same pictures in QOI and PNG

## Original software

None recorded yet.

## Related formats

- [QOIR](../q/qoir.md): an experiment that goes on from this format
- [PNG](../p/png.md)

## Technical specification

Numbers are big-endian. The header has 14 bytes: `qoif`, the width and the height (4 bytes each), the number of channels (3 or 4), and a byte about the colours.

Each pixel is then written in the shortest of these ways:

- as before (a run)
- as one of the last 64 colours seen
- as a small difference from the one before
- in full

The end is marked by seven zero bytes and a 1.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Quite_OK_Image_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Quite_OK_Image_Format), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/quiteOK.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/quiteOK.js)
- <https://github.com/phoboslab/qoi/blob/master/qoi.h>
- <https://qoiformat.org/>
