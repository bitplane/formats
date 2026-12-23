---
id: phm
name: "PHM"
also_known_as: []
kinds: ["raster"]
extensions: ["phm"]
mime_types: []
platforms: []
developers: []
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: "PHM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# PHM

PHM is a raster image format. It is an extension of the [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats), especially [PFM](../p/pfm-portable-float-map.md). Each color sample is a 16-bit floating-point number.

Its full name is variously given as "Portable Float Map with 16-bit Half", "Simple Portable Half Float Map", "Portable HalfFloatMap", etc.

## How to recognise it

Grayscale PHM files start with bytes `'P' 'h' 0x0a`.

RGB color PHM files start with bytes `'P' 'H' 0x0a`.

## Versions and variants

No versions are recorded. The idea comes from [a proposal by the Oyranos project](https://web.archive.org/web/20150531083445/http://www.oyranos.org/2015/03/portable-float-map-with-16-bit-half/) of March 2015.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| ffmpeg | reads and writes |
| libphm | reads and writes; a small C library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Oyranos: Portable Float Map with 16-bit Half](https://web.archive.org/web/20150531083445/http://www.oyranos.org/2015/03/portable-float-map-with-16-bit-half/) (archived copy)

## Samples

- <https://github.com/syoyo/libphm/blob/main/asakusa.phm>

## Original software

None recorded yet.

## Related formats

- [PFM](../p/pfm-portable-float-map.md): the same with 32-bit samples

## Technical specification

The same as PFM, with 16-bit floating-point samples in place of 32-bit ones. The case of the second letter tells colour (`PH`) from grey (`Ph`).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PHM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PHM), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- <https://github.com/syoyo/libphm>
- [FFmpeg: `libavcodec/pnmdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/pnmdec.c#L506)
