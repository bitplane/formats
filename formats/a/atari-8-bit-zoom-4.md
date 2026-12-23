---
id: atari-8-bit-zoom-4
name: "Atari 8-bit Zoom-4"
also_known_as: ["ZM4"]
kinds: ["raster"]
extensions: ["zm4"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zoom4"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari 8-bit Zoom-4

A picture of 64 × 64 pixels in 16 shades for Atari 8-bit computers, from Zoom-4 Graphics Editor.

## How to recognise it

There is no signature. The file has 2,048 bytes. The extension is `.zm4`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 2,048 bytes, 16 shades |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeZm4`

## Samples

- [dexvert samples: zoom4](https://sembiance.com/fileFormatSamples/image/zoom4/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The picture has 64 × 64 pixels in 16 shades, four bits per pixel, 32 bytes per row, from the top left.

## Open questions and notes

- The Polish site atarionline.pl lists the program as Zoom-4 Graphics Editor. No author or date was found.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 16746](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16746)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeZm4`
