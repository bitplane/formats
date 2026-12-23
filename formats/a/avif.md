---
id: avif
name: "AVIF"
also_known_as: []
kinds: ["raster"]
extensions: ["avif", "avifs"]
mime_types: ["image/avif", "image/avif-sequence"]
platforms: []
developers: []
first_released: "2018 (draft)"
date_basis: "sourced"
registry_ids:
  just_solve: "AVIF"
  pronom: ["fmt/2062"]
  wikidata: ["Q59913607"]
  loc: []
  dexvert: ["avif"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# AVIF

AVIF (AV1 Image File Format) is an image and animation file format, an extension of [HEIF](../h/heif.md) allowing images encoded with [AV1](https://fileformats.archiveteam.org/wiki/AV1). Most files will only have AV1-encoded images, but a mixture of different encodings is allowed. Early draft versions were named AV1 Still Image File Format.

## How to recognise it

The [brands](https://fileformats.archiveteam.org/wiki/Boxes/atoms_format) "`avif`" and either "`MA1B`" or "`MA1A`" are present.

Names other tools give it: `AV1 Image File Format bitmap`, `ISO Media, AVIF Image`, `image/avif`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| AV1 Image File Format | not given | [fmt/2062](https://pronom.nationalarchives.gov.uk/fmt/2062) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes, with conditions |
| image-rs | writes; reads with conditions |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| avifdec | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [abydos](http://snisurset.net/code/abydos/)
- [avif2png](https://github.com/Xelitan/avif2png) - simple command line converter
- [AVIF/HEIC converter](https://xelitan.com/convert-avif-heic-to-jpg) - free, on-line converter for AVIF and HEIC images, no ads, no registration

## Documentation

- [AV1 Image File Format (AVIF)](https://aomediacodec.github.io/av1-avif/)
  - [Related GitHub projects](https://github.com/AOMediaCodec)

### More links

- [AV1](https://en.wikipedia.org/wiki/AV1)
- [AVIF Creating a new Image Format in the Open](https://www.youtube.com/watch?v=BUkRlfkv2D8) by Jon Bauman.

## Samples

- [dexvert samples: avif](https://sembiance.com/fileFormatSamples/image/avif/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Libraries

- [libavif](https://github.com/AOMediaCodec/libavif)
- [libheif](https://github.com/strukturag/libheif) - supports HEIC and AVIF
- [Unit for Delphi/Free Pascal/Lazarus](https://github.com/Xelitan/AVIF-and-HEIC-for-Delphi-Lazarus) - reads and writes AVIF and HEIC images

## Open questions and notes

- image-rs only decodes with the avif-native feature, which needs dav1d

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/AVIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AVIF), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers) ffmpeg decoder/demuxer list
- [dexvert: `src/format/image/avif.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/avif.js)
- [image-rs: `Cargo.toml`](https://github.com/image-rs/image/blob/76e57184f22772dad1138e96954e57945406b15e/Cargo.toml)
