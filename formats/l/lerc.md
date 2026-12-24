---
id: lerc
name: "LERC"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["lrc"]
mime_types: []
platforms: []
developers: ["Esri"]
first_released: "2010"
date_basis: "sourced"
registry_ids:
  just_solve: "LERC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lercImage"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# LERC

LERC (Limited Error Raster Compression) packs grids of numbers such as heights or satellite measurements. The user sets the largest error allowed per pixel, which can be zero. It was developed by Esri, the maker of ArcGIS. LERC data is found in files of its own and inside [GeoTIFF](../g/geotiff.md) and [MRF](https://fileformats.archiveteam.org/wiki/Meta_Raster_Format) files.

## How to recognise it

- Lerc2 files start with `Lerc2 ` (with a space).
- Lerc1 files start with `CntZImage `.

The usual extension is `.lrc`. Names other tools give it: `Lerc2 bitmap`, `Lerc1 compressed bitmap`.

## Versions and variants

The version of the data is not the same as the version of the library, which is 4.1.

| Version | Date | What changed | Source |
|---|---|---|---|
| Lerc1 | not found | First kind | [Esri README](https://github.com/Esri/lerc/blob/3a8f131ac61cda2d3a0050f23525c7f910833ace/README.md) |
| Lerc2 v1 to v5 | not found | New layout; v4 (2.4) added several values per pixel | [Esri README](https://github.com/Esri/lerc/blob/3a8f131ac61cda2d3a0050f23525c7f910833ace/README.md) |
| Lerc2 v6 | not found | A "no data" value for mixed pixels | [Specification](https://github.com/Esri/lerc/blob/3a8f131ac61cda2d3a0050f23525c7f910833ace/doc/Lerc_ByteStream_Specification.pdf) |

## What opens it

| Program | What it does |
|---|---|
| [Esri's library](https://github.com/Esri/lerc) (Apache-2.0) | reads all versions, writes the newest; also for Python and other languages |
| GDAL | reads `.lrc` files since 3.14; before that through its MRF driver |
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LERC Byte Stream Specification](https://github.com/Esri/lerc/blob/3a8f131ac61cda2d3a0050f23525c7f910833ace/doc/Lerc_ByteStream_Specification.pdf)
- [Esri README](https://github.com/Esri/lerc/blob/3a8f131ac61cda2d3a0050f23525c7f910833ace/README.md)

### More links

- [LERC - Limited Error Raster Compression](https://esri.github.io/lerc/)

## Samples

- [dexvert samples: lercImage](https://sembiance.com/fileFormatSamples/image/lercImage/)

## Original software

None recorded yet.

## Related formats

- [GeoTIFF](../g/geotiff.md): can use LERC as its compression
- [Meta Raster Format](https://fileformats.archiveteam.org/wiki/Meta_Raster_Format): can hold LERC data

## Technical specification

Little-endian. The Lerc2 v6 header:

| Field | Size |
|---|---|
| `Lerc2 ` | 6 |
| version, checksum | 4 + 4 |
| height, width | 4 + 4 |
| values per pixel, number of valid pixels | 4 + 4 |
| block size, such as 8 | 4 |
| length of the data | 4 |
| number type | 4 |
| number of further parts | 4 |
| flags | 4 × 1 |
| largest error allowed, lowest value, highest value | 8 each, plus two for "no data" |

After it come a mask of valid pixels, the range of values, and the pixels. Pixels are packed in small blocks with just as many bits as the allowed error needs. Bytes can use a Huffman code instead. Several bands are stored one after another.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LERC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LERC), CC0
- [dexvert: `src/format/image/lercImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/lercImage.js)
- [gdal: `doc/source/drivers/raster/lerc.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/lerc.rst)
- [LERC byte stream specification](https://github.com/Esri/lerc/blob/3a8f131ac61cda2d3a0050f23525c7f910833ace/doc/Lerc_ByteStream_Specification.pdf)
- [Esri README](https://github.com/Esri/lerc/blob/3a8f131ac61cda2d3a0050f23525c7f910833ace/README.md)
