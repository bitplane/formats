---
id: avif
name: "AVIF"
also_known_as: ["AVIFS", "AVIF image sequence"]
kinds: ["raster", "animation"]
extensions: ["avif", "avifs"]
mime_types: ["image/avif", "image/avif-sequence"]
platforms: []
developers: ["Alliance for Open Media"]
first_released: "2018"
date_basis: "sourced; a draft"
registry_ids:
  just_solve: "AVIF"
  pronom: ["fmt/2062"]
  wikidata: ["Q59913607"]
  loc: []
  dexvert: ["avif"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# AVIF

AVIF (AV1 Image File Format) is an image and animation file format, an extension of [HEIF](../h/heif.md) allowing images encoded with [AV1](https://fileformats.archiveteam.org/wiki/AV1). Most files will only have AV1-encoded images, but a mixture of different encodings is allowed. Early draft versions were named AV1 Still Image File Format.

## How to recognise it

The file has `ftyp` at offset 4, usually followed by `avif`. Animations have `avis`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| First sample pictures | 14 December 2018 | Published by Netflix before the format was final | [Wikipedia](https://en.wikipedia.org/wiki/AVIF) |
| 1.0 | 19 February 2019 | First final version | [Wikipedia](https://en.wikipedia.org/wiki/AVIF), [fmt/2062](https://pronom.nationalarchives.gov.uk/fmt/2062) |
| 1.2.0 | 16 October 2025 | The current version | [specification](https://aomediacodec.github.io/av1-avif/) |

### Image sequences

A moving picture: a row of pictures packed with the AV1 video method. The file has `ftypavis` at offset 4, and the extension is `.avif` or `.avifs`. The MIME type is `image/avif-sequence`. Pillow reads and writes sequences.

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

### From the ArchiveTeam wiki

- [avif2png](https://github.com/Xelitan/avif2png) - simple command line converter
- [AVIF/HEIC converter](https://xelitan.com/convert-avif-heic-to-jpg) - free, on-line converter for AVIF and HEIC images, no ads, no registration

## Documentation

- [AV1 Image File Format (AVIF)](https://aomediacodec.github.io/av1-avif/)
  - [Related GitHub projects](https://github.com/AOMediaCodec)

### More links

- [AV1](https://en.wikipedia.org/wiki/AV1)
- [AVIF Creating a new Image Format in the Open](https://www.youtube.com/watch?v=BUkRlfkv2D8) by Jon Bauman.
- [AV1 Image File Format](https://aomediacodec.github.io/av1-avif/), sections 3 and 6.3

## Samples

- [dexvert samples: avif](https://sembiance.com/fileFormatSamples/image/avif/)

## Original software

None recorded yet.

## Related formats

- [HEIF](../h/heif.md): the container AVIF is built on
- [AVCI](../a/avci-avc-still-in-heif.md): the same container with an older packing

## Technical specification

From the specification. An AVIF file is a HEIF file, made of boxes with a length and a four-letter name. A picture is stored as AV1 data with exactly one sequence header. Transparency is a second, grey picture that is linked to the first. Large pictures can be put together from tiles, and one file can hold several pictures or versions of one in rising quality.

### Image sequences

From sections 3 and 6.3 of the AVIF specification. The pictures are stored in a track, as in a video file, whose handler is `pict`. Each picture is one AV1 temporal unit. The brand `avis` marks files with such a track.

## Open questions and notes

- image-rs only decodes with the avif-native feature, which needs dav1d

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/AVIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AVIF), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/avif.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/avif.js)
- [image-rs: `Cargo.toml`](https://github.com/image-rs/image/blob/76e57184f22772dad1138e96954e57945406b15e/Cargo.toml)
- [AV1 Image File Format](https://aomediacodec.github.io/av1-avif/)
- [Wikipedia: AVIF](https://en.wikipedia.org/wiki/AVIF)
- Date of Image sequences: <https://en.wikipedia.org/wiki/AVIF>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AV1 Image File Format Sequence bitmap`
