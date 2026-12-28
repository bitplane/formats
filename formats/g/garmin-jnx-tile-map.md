---
id: garmin-jnx-tile-map
name: "Garmin JNX tile map"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["jnx"]
mime_types: []
platforms: []
developers: ["Garmin"]
first_released: "~2010"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# Garmin JNX tile map

JNX is a map format for Garmin's navigation devices. A file holds many small [JPEG](../j/jpeg.md) pictures of a map or satellite photo, at up to several scales.

## How to recognise it

Extension `.jnx`.

## Versions and variants

Versions 3 and 4 are known. Version 4 adds a drawing order (ImageMagick).

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads versions 3 and 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [Garmin BaseCamp](https://www.garmin.com/en-US/software/basecamp/): the maker's page of its map program, free. That it writes these files is not said there

It was not opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): used for the tiles

## Technical specification

From ImageMagick's source: little-endian. A version, a number for the device, the corners of the area in degrees, and the number of scales. For each scale there is a number of tiles, where their list starts, and the scale. Each tile has its own corners, size, length and place.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ImageMagick: `coders/jnx.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/jnx.c)
