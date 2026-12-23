---
id: atari-8-bit-visualizer
name: "Atari 8-bit Visualizer"
also_known_as: ["Visualizer PIC"]
kinds: ["raster"]
extensions: ["pic"]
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
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari 8-bit Visualizer

A picture of 160 × 79 pixels in 4 colours, with four lines of text, for Atari 8-bit computers. It comes from the program Visualizer.

## How to recognise it

There is no signature. The file has 3,325 bytes. The extension `.pic` is shared with many other formats.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: told by its 3,325 bytes among the .pic files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeVisualizer`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Five bytes of colours come first, then a picture of 160 × 79 pixels in 4 colours, two bits per pixel, 40 bytes per row. The last 160 bytes are four lines of text in the computer's screen codes.

## Open questions and notes

- The Polish site atarionline.pl lists the program. No author or date was found.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 16652](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16652)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeVisualizer`
