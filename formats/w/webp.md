---
id: webp
name: "WebP"
also_known_as: []
kinds: ["raster"]
extensions: ["webp"]
mime_types: ["image/webp"]
platforms: []
developers: ["Google"]
first_released: "2010"
date_basis: "sourced"
registry_ids:
  just_solve: "WebP"
  pronom: ["fmt/566", "fmt/567", "fmt/568"]
  wikidata: ["Q62617958"]
  loc: []
  dexvert: ["webp"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# WebP

WebP is an image file format developed by Google, primarily intended for use on web pages. WebP files can be either static images or animations with no sound.

It can use either lossy or lossless compression. Its lossy compression is based on portions of the [VP8](https://fileformats.archiveteam.org/wiki/VP8) video compression format.

It uses the [RIFF](https://fileformats.archiveteam.org/wiki/RIFF) container format.

See also [WebP 2](../w/webp-2.md).

## How to recognise it

Files begin with bytes `'R' 'I' 'F' 'F' ?? ?? ?? ?? 'W' 'E' 'B' 'P'`.

Names other tools give it: `WebP bitmap`, `RIFF Datei: unbekannter Typ 'WEBP'`, `Generic RIFF file WEBP`, `Format: WebP`, `image/webp`, `piped webp sequence (webp_pipe)`, `deark: riff (WebP)`, `WebP Animation (webp)`, `image:Google.WebPFormat`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| WebP | Extended | [fmt/568](https://pronom.nationalarchives.gov.uk/fmt/568) |
| WebP | Lossless | [fmt/567](https://pronom.nationalarchives.gov.uk/fmt/567) |
| WebP | Lossy | [fmt/566](https://pronom.nationalarchives.gov.uk/fmt/566) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes, with conditions |
| image-rs | reads and writes |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Google Chrome](https://www.google.com/chrome/) can display WebP images
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [abydos](http://snisurset.net/code/abydos/)
- [webp2png](https://github.com/Xelitan/webp2png) - simple command line converter to PNG, BMP, JPG, PNM

## Documentation

### More links

- [Google's WebP page](https://developers.google.com/speed/webp/)
- [Wikipedia article](https://en.wikipedia.org/wiki/WebP)
- [Online demonstrator](http://xooyoozoo.github.io/yolo-octo-bugfixes/) - shows quality differences between similarly-sized images in [JPEG](../j/jpeg.md), [JP2](../j/jp2.md), WebP and [BPG](../b/bpg.md) formats
- [How WebP works (lossly mode)](https://medium.com/@duhroach/how-webp-works-lossly-mode-33bd2b1d0670)

## Samples

- [dexvert samples: webp](https://sembiance.com/fileFormatSamples/image/webp/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Libraries

- libwebp: [download](https://developers.google.com/speed/webp/download) · [development](http://www.webmproject.org/code/#webp-repositories)
- [Library for Delphi/Lazarus/Free Pascal](https://github.com/Xelitan/WEBP-for-Delphi-Lazarus) - open source library to read/write WEBP

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WebP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WebP), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
