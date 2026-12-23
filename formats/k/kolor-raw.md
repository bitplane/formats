---
id: kolor-raw
name: "Kolor Raw"
also_known_as: ["KRO"]
kinds: ["raster"]
extensions: ["kro"]
mime_types: []
platforms: []
developers: ["Kolor"]
first_released: "<=2013"
date_basis: "sourced; the maker's page was last changed on 21 February 2013"
registry_ids:
  just_solve: "Kolor Raw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kro"]
opened_by: "open tool"
status: researched
needs: []
---

# Kolor Raw

KRO is a plain uncompressed picture file by Kolor, the makers of the panorama program Autopano. It stores red, green, blue and usually transparency, with 8, 16 or 32 bits each.

## How to recognise it

Files begin with ASCII characters "`KRO`", followed by `0x01` for the version, followed by width and height in 4 BE bytes each.

Names other tools give it: `Kolor Raw image format`, `AutoPano RAW format :kro:`.

## Versions and variants

Only version 1 is known.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes 8, 16 and 32 bits |
| wuimg | decodes the picture |
| XnView | reads and writes, according to Kolor |
| KRPano Tools | reads it to make tiles, according to Kolor |
| Konvertor | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KRO format specification](https://web.archive.org/web/20140202144715/http://www.autopano.net/wiki-en/Format_KRO), from Kolor's Autopano wiki; archived copy
- [GDAL: KRO](https://gdal.org/en/stable/drivers/raster/kro.html)

## Samples

- [dexvert samples: kro](https://sembiance.com/fileFormatSamples/image/kro/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Everything is big-endian.

| Offset | Size | Field |
|---|---|---|
| 0 | 3 | `KRO` |
| 3 | 1 | version, 1 |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | bits per value: 8, 16 or 32 |
| 16 | 4 | values per pixel: 4 (RGBA) or 3 (RGB) |
| 20 | | pixels, top row first |

16-bit values are whole numbers. 32-bit values are floating point. There is no colour profile or other information.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kolor_Raw), CC0
- [dexvert: `src/format/image/kro.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kro.js)
- [gdal: `doc/source/drivers/raster/kro.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/kro.rst)
- Date and layout: <https://web.archive.org/web/20140202144715/http://www.autopano.net/wiki-en/Format_KRO>
