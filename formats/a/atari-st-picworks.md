---
id: atari-st-picworks
name: "Atari ST Picworks"
also_known_as: ["CP3"]
kinds: ["raster"]
extensions: ["cp3"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "?1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["picworks"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Atari ST Picworks

A packed black and white picture of 640 × 400 pixels from Picworks, a program for the Atari ST.

## How to recognise it

There is no signature. The extension is `.cp3`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one-colour screen, packed by counts and values |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: Picworks](https://temlib.org/AtariForumWiki/index.php/Picworks_file_format), with code to unpack
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCp3`

## Samples

- [dexvert samples: picworks](https://sembiance.com/fileFormatSamples/image/picworks/)

## Original software

Not found. archive.org was searched for Picworks.

## Related formats

None recorded yet.

## Technical specification

From the Atari Forum Wiki and RECOIL's source. Numbers are 2 bytes, big-endian. The file has two parts: a list of counts, and the data. The first number is how many pairs of counts there are, and two bytes follow that are not used. In each pair, the first says how many blocks of 8 bytes to copy from the data, and the second how often to repeat the next block. What is left of the 32,000 bytes is copied as it is.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12620](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12620)
- [Atari Forum Wiki: Picworks](https://temlib.org/AtariForumWiki/index.php/Picworks_file_format)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCp3`
