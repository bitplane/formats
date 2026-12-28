---
id: sakura-svslide
name: "Sakura slide (SVSLIDE)"
also_known_as: ["Sakura VisionTek Slide Image"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["svslide"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "platform", "developer", "original software"]
---

# Sakura slide (SVSLIDE)

Very large pictures of microscope slides, by the name from scanners of Sakura. A file is a database that holds the slide at several sizes, cut into tiles, with smaller pictures of the label and the whole slide.

## How to recognise it

The file is an SQLite 3 database. The table `DataManagerSQLiteConfigXPO` has one row, which names a second table. In that table a row with the id `++MagicBytes` has the data `SVGigaPixelImage`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenSlide](https://openslide.org/formats/sakura/) | C library; reads the tiles and the extra pictures |

## Documentation

- [OpenSlide: Sakura format](https://openslide.org/formats/sakura/): tables and tiles

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Sakura" together with "slide" and "scanner". The maker's site could not be read.

## Related formats

None known.

## Technical specification

From OpenSlide's page.

| Table | Contents |
|---|---|
| `DataManagerSQLiteConfigXPO` | the name of the table with the tiles |
| `SVSlideDataXPO` | facts on the slide: date, description, keywords; links to the pictures of the label and the whole slide |
| `SVHRScanDataXPO` | facts on the scan: millimetres in a pixel, power of the lens, a thumbnail |
| `SVScannedImageDataXPO` | the extra pictures as JPEG |
| `tile` | a list of tiles; missing in some files |
| the named table | everything else as rows of id, size and data |

A tile has an id such as `T;2048|4096;4;2;0`: x and y at full size, how much the level is reduced, the colour and the focal plane. Each colour of a tile is a grey JPEG of its own: 0 is red, 1 green, 2 blue. The same id with `#` at the end has the MD5 sum of the tile. `++VersionBytes` has the version of the format, for example 1.0.0.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [OpenSlide: Sakura format](https://openslide.org/formats/sakura/)
