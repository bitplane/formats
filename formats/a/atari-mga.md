---
id: atari-mga
name: "Atari MGA"
also_known_as: ["MGA"]
kinds: ["raster"]
extensions: ["mga"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["atariMGA"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Atari MGA

A picture in 256 colours for Atari 8-bit computers. Which program made it was not found.

## How to recognise it

There is no signature. The file has 7,856 bytes. The extension is `.mga`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 7,856 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMga`

## Samples

- [dexvert samples: atariMGA](https://sembiance.com/fileFormatSamples/image/atariMGA/)

## Original software

Not found. The program is not known. The list of Atari graphics programs at [atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika) was looked through.

## Related formats

- [Plama 256](../a/atari-8-bit-plama-256.md): also mixes rows of shades and rows of colours

## Technical specification

From RECOIL's source. The picture has 80 × 96 pixels. Rows of 40 bytes with 16 shades take turns with rows of 40 bytes with 16 colours, four bits per pixel. At offset 7,680 are 40 bytes of text in the computer's screen codes. The last 136 bytes are unknown.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 17704](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17704)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMga`
