---
id: webp
name: "WebP"
also_known_as: ["Animated WebP"]
kinds: ["raster", "animation"]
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
status: researched
needs: []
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

| Version | Date | What changed | Source |
|---|---|---|---|
| Lossy | 30 September 2010 | First version; packed like a frame of VP8 video | [Wikipedia: WebP](https://en.wikipedia.org/wiki/WebP), [fmt/566](https://pronom.nationalarchives.gov.uk/fmt/566) |
| Extended | 3 October 2011 | Animation, colour profile, Exif and XMP | as above, [fmt/568](https://pronom.nationalarchives.gov.uk/fmt/568) |
| Lossless | 18 November 2011 | A new way of packing without loss; transparency for both kinds | as above, [fmt/567](https://pronom.nationalarchives.gov.uk/fmt/567) |
| RFC 9649 | November 2024 | Published as an internet standard document | [RFC 9649](https://www.rfc-editor.org/rfc/rfc9649.html) |

### Animation

Files with several frames, a replacement for animated [GIF](../g/gif.md). The first block is `VP8X` with the animation flag set, followed by an `ANIM` block. The extended format that allows this was announced on 3 October 2011.

Pillow reads and writes animations, image-rs reads them, and ImageMagick reads and writes them with conditions.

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

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Google Chrome](https://www.google.com/chrome/) can display WebP images
- [abydos](http://snisurset.net/code/abydos/)
- [webp2png](https://github.com/Xelitan/webp2png) - simple command line converter to PNG, BMP, JPG, PNM

## Documentation

- [RFC 9649: WebP Image Format](https://www.rfc-editor.org/rfc/rfc9649.html)
- [Google: WebP container specification](https://developers.google.com/speed/webp/docs/riff_container)

### More links

- [Google's WebP page](https://developers.google.com/speed/webp/)
- [Wikipedia article](https://en.wikipedia.org/wiki/WebP)
- [Online demonstrator](http://xooyoozoo.github.io/yolo-octo-bugfixes/) - shows quality differences between similarly-sized images in [JPEG](../j/jpeg.md), [JP2](../j/jp2.md), WebP and [BPG](../b/bpg.md) formats
- [How WebP works (lossly mode)](https://medium.com/@duhroach/how-webp-works-lossly-mode-33bd2b1d0670)
- [RFC 9649: WebP Image Format](https://www.rfc-editor.org/rfc/rfc9649.txt), section 2.7.1.1 covers animation

## Samples

- [dexvert samples: webp](https://sembiance.com/fileFormatSamples/image/webp/)

## Original software

None recorded yet.

## Related formats

- [WebP 2](../w/webp-2.md): an experiment to improve on it
- [GIF](../g/gif.md): what it is meant to replace

## Technical specification

From RFC 9649.

- The file is a RIFF file: `RIFF`, the size, `WEBP`, and then blocks, each with a name of four letters and a size. The whole file can have at most 4 GiB.
- Simple pictures have one block: `VP8 ` (with a space) with loss, or `VP8L` without loss.
- Extended files start with a `VP8X` block, which says what else is there. Then come `ICCP` (colour profile), `ANIM` and `ANMF` (animation), `ALPH` (transparency), the picture, and `EXIF` and `XMP `.

### Animation

From RFC 9649, section 2.7.1.1. The `ANIM` block gives the background colour (4 bytes) and how often to repeat (2 bytes, 0 for without end). Each frame is an `ANMF` block with its place, size, time on screen, and whether it is mixed with the frame before or cleared afterwards. Inside is a normal still picture, lossy (`VP8 `, perhaps with `ALPH`) or lossless (`VP8L`).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WebP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WebP), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [RFC 9649](https://www.rfc-editor.org/rfc/rfc9649.html)
- [Wikipedia: WebP](https://en.wikipedia.org/wiki/WebP)
- Date of Animation: [Wikipedia: WebP](https://en.wikipedia.org/wiki/WebP) (the extended format with animation was announced on 3 October 2011)
