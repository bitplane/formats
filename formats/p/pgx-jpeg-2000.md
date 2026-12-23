---
id: pgx-jpeg-2000
name: "PGX (JPEG 2000)"
also_known_as: []
kinds: ["raster"]
extensions: ["pgx"]
mime_types: []
platforms: []
developers: []
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PGX (JPEG 2000)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jpeg2000PGX"]
opened_by: "library"
status: researched
needs: ["date"]
---

# PGX (JPEG 2000)

PGX is an uncompressed raster image file format used in [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) conformance testing, and said to be used by the "JPEG 2000 Verification Model".

A PGX file stores only a single component, so it is limited to grayscale unless multiple PGX files are combined to make a color image.

## How to recognise it

PGX files begin with ASCII characters "`PG ML`", or "`PG LM`".

Names other tools give it: `PGX JPEG 2000 bitmap`, `piped pgx sequence (pgx_pipe)`.

## Versions and variants

The only variants are the two byte orders: `ML` (high byte first) and `LM` (low byte first).

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [OpenJPEG](http://www.openjpeg.org/) - `opj_compress` can convert PGX to [JP2](../j/jp2.md)
- [JasPer](http://www.ece.uvic.ca/~frodo/jasper/)
- [Rest7 Online Image Converter](https://web.archive.org/web/20151120235307/http://imageconverter.rest7.com/) (archived copy)

## Documentation

- [ITU-T Rec. T.803](http://www.openjpeg.org/conformance/T.803e.pdf) (dead link, no archived copy found), §B.2.6: Reference components file format

## Samples

- <https://github.com/uclouvain/openjpeg-data/tree/master/baseline> ...
- [dexvert samples: jpeg2000PGX](https://sembiance.com/fileFormatSamples/image/jpeg2000PGX/)

## Original software

None recorded yet.

## Related formats

- [JP2](../j/jp2.md) and [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): what it is used to test

## Technical specification

One line of text and then plain samples. The line holds `PG`, the byte order, a plus or minus sign for unsigned or signed samples, the number of bits, the width and the height. From [ImageMagick: `coders/pgx.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pgx.c#L184).

## Open questions and notes

- openjpeg.org did not answer, so ITU-T T.803, which defines the format, was not opened.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PGX_(JPEG_2000)), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/jpeg2000PGX.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jpeg2000PGX.js)
