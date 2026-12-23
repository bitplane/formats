---
id: magick-persistent-cache
name: "Magick Persistent Cache"
also_known_as: []
kinds: ["raster"]
extensions: ["mpc", "cache"]
mime_types: []
platforms: []
developers: []
first_released: "<=2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Magick Persistent Cache"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification", "samples"]
---

# Magick Persistent Cache

Magick Persistent Cache (MPC) is a raster graphics format associated with [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick). It is intended to be used for temporary or intermediate data.

The format consists of two files: an .mpc file, and a .cache file. The .mpc file uses a format similar to [MIFF](../m/miff.md), and the .cache file contains [raw bitmap](../r/raw-bitmap.md) data.

## How to recognise it

The .mpc file begins with "`id=MagickCache`".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [ImageMagick File Handling: mpc](https://www.imagemagick.org/Usage/files/#mpc)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Magick_Persistent_Cache>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Magick_Persistent_Cache), CC0
