---
id: tiare-gra
name: "Tiare GRA"
also_known_as: []
kinds: ["raster"]
extensions: ["gra"]
mime_types: []
platforms: []
developers: ["Tiare", "JAST"]
first_released: "<=1995"
date_basis: "sourced limit: GARbro lists games of June and September 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tiareGRA"]
opened_by: "open tool"
status: researched
needs: []
---

# Tiare GRA

A picture with 16 colours from Japanese games by Tiare and JAST, both of 1995.

## How to recognise it

No signature at the start. A text ends with `1A` in the first 48 bytes, and a zero byte ends the header text after that.

## Versions and variants

None recorded. A bit in the header says whether the file has a palette.

## What opens it

| Program | What it does |
|---|---|
| GARbro | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro: `ImageGRA.cs`](https://github.com/morkt/GARbro/blob/master/Legacy/Tiare/ImageGRA.cs)

## Samples

- [dexvert samples: tiareGRA](https://sembiance.com/fileFormatSamples/image/tiareGRA/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

High byte first. After the text come the flags and some bytes that may be skipped, then the width and the height with 16 bits each. A palette of 16 colours follows, with one byte each for red, green and blue. If there is none, GARbro uses a fixed palette. Each pixel has four bits. GARbro unpacks them in the way of the PC-98 `.gra` format.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/morkt/GARbro/blob/master/Legacy/Tiare/ImageGRA.cs>
- [GARbro: `ImageGRA.cs`](https://github.com/morkt/GARbro/blob/master/Legacy/Tiare/ImageGRA.cs)
