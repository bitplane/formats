---
id: apple-ii-sprites
name: "Apple II sprites"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Apple II"]
developers: []
first_released: "?1982"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["a2Sprites"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# Apple II sprites

A list of numbers in plain text that draws one or more shapes on an Apple II screen. Which program made it was not found.

## How to recognise it

There is no signature. The file is text; the extension `.spr` is shared with many other formats.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: reads a text list of numbers and draws the sprites |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAppleSpr`

## Samples

- [dexvert samples: a2Sprites](https://sembiance.com/fileFormatSamples/image/a2Sprites/)

## Original software

Not found. The program is not known, so there was no name to look for.

## Related formats

- [DHR](../d/dhr-double-hi-res-raster.md): binary sprites for the double hi-res mode

## Technical specification

From RECOIL's source. The file is a row of numbers, separated by spaces or line ends. They can be decimal, hexadecimal with `$` in front, or binary with `%`. For each shape there are five numbers: width in bytes, height, order, and left and top position. Then come the bytes of the shape, 8 pixels each, column by column if the order is 2, otherwise row by row. A height of 0 ends the list.

## Open questions and notes

- dexvert's author knew only one sample.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 8756](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8756)
- [dexvert: `src/format/image/a2Sprites.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/a2Sprites.js)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAppleSpr`
