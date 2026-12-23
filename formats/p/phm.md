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
status: draft
needs: ["versions", "specification"]
---

# PHM

PHM is a raster image format. It is an extension of the [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats), especially [PFM](../p/pfm-portable-float-map.md). Each color sample is a 16-bit floating-point number.

Its full name is variously given as "Portable Float Map with 16-bit Half", "Simple Portable Half Float Map", "Portable HalfFloatMap", etc.

## How to recognise it

Grayscale PHM files start with bytes `'P' 'h' 0x0a`.

RGB color PHM files start with bytes `'P' 'H' 0x0a`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| ffmpeg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [libphm](https://github.com/syoyo/libphm)

## Documentation

### More links

- [Oyranos: Portable Float Map with 16-bit Half](http://www.oyranos.org/2015/03/portable-float-map-with-16-bit-half/)

## Samples

- <https://github.com/syoyo/libphm/blob/main/asakusa.phm>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PHM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PHM), CC0
- ffmpeg decoder/demuxer list
