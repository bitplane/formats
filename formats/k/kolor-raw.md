---
id: kolor-raw
name: "Kolor Raw"
also_known_as: []
kinds: ["raster"]
extensions: ["kro"]
mime_types: []
platforms: []
developers: []
first_released: "~2009"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Kolor Raw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kro"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Kolor Raw

Kolor Raw format (KRO) is a simple uncompressed raster image format, presumably associated with Kolor products such as Autopano.

It supports RGB and RGBA color types. It supports 8 or 16 bits per sample, or floating point with 32 bits per sample.

## How to recognise it

Files begin with ASCII characters "`KRO`", followed by `0x01` for the version, followed by width and height in 4 BE bytes each.

Names other tools give it: `Kolor Raw image format`, `AutoPano RAW format :kro:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| GDAL | decodes the picture: raw data of 8, 16 or 32 bits, reads and writes |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- (formerly <http://www.autopano.net/wiki-en/Format_KRO)> <https://web.archive.org/web/20140202144715/http://www.autopano.net/wiki-en/Format_KRO>

## Samples

- [dexvert samples: kro](https://sembiance.com/fileFormatSamples/image/kro/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a 20-byte header, followed by the pixel data.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Kolor_Raw), CC0
- [dexvert: `src/format/image/kro.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kro.js)
- [gdal: `doc/source/drivers/raster/kro.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/kro.rst)
