---
id: ecw
name: "ECW"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ecw"]
mime_types: []
platforms: []
developers: ["Earth Resource Mapping", "ERDAS", "Hexagon"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "ECW"
  pronom: ["fmt/371"]
  wikidata: []
  loc: []
  dexvert: ["enhancedCompressedWavelet"]
opened_by: "open tool"
status: researched
needs: []
---

# ECW

ECW (Enhanced Compression Wavelet) is a closed format for aerial photographs and satellite pictures, which can be very large. It was made by Earth Resource Mapping in Australia, and now belongs to Hexagon.

## How to recognise it

Extension `.ecw`. Files of versions 1 and 2 begin with `65` and the version number; version 3 files begin with `00 00 00 10` (ecw2tiff). EasyCAD, sound and crossword files also use `.ecw`.

Names other tools give it: `Enhanced Compressed Wavelet`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | no map position | ecw2tiff |
| 2 | not found | adds the map position | ecw2tiff |
| 3 | not found | made of boxes, as in JPEG 2000 files | ecw2tiff |

PRONOM: [fmt/371](https://pronom.nationalarchives.gov.uk/fmt/371), no version given.

## What opens it

| Program | What it does |
|---|---|
| ecw2tiff (Rust, MIT, July 2026) | decodes the picture: own decoder for v1, v2 and v3 with no SDK; v3 files whose block table is not stored raw are refused; provenance note says it was written from a behavioural specification; not independently checked |
| libecwj2 3.3 (2006 vendor SDK, source available) | partial: version 2 files only; vendor public-use licence tied to GPL-style applications |
| GDAL | needs a closed SDK: needs the ERDAS ECW/JP2 SDK |
| mrsiddecode | needs a closed SDK: closed |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [IrfanView](http://www.irfanview.com/) (with PlugIn)

## Documentation

- [ecw2tiff: specification](https://github.com/itamarwe/ecw2tiff/blob/main/docs/SPEC.md), byte by byte for versions 1 to 3. It describes what files look like, and does not say how that was found out
- [Wikipedia: ECW](https://en.wikipedia.org/wiki/ECW_(file_format))
- [ECW Format (archived)](https://web.archive.org/web/20111110220520/http://www.erdas.com/products/ecw/ecw/details.aspx)

## Samples

- <http://www.terracolor.net/sample_imagery.html>
- <https://web.archive.org/web/20150416202955/http://www1.getmapping.com/Support/Samples>
- [dexvert samples: enhancedCompressedWavelet](https://sembiance.com/fileFormatSamples/image/enhancedCompressedWavelet/)
- three synthetic test files in ecw2tiff; no larger public set was looked up

## Original software

- Where: ERDAS ECW/JP2 SDK 5.x, free for desktop decoding
- Exports: ecw2tiff writes BigTIFF; GDAL with the SDK writes GeoTIFF

## Related formats

None recorded yet.

## Technical specification

From ecw2tiff's description: the picture is turned into several levels of detail with a wavelet transform. Each level is cut into tiles, and a directory gives the place of each tile. The numbers in a tile are packed with run lengths, Huffman codes or range coding.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q1343033>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ECW), CC0
- <https://github.com/itamarwe/ecw2tiff>
- <https://cos.googlesource.com/third_party/overlays/portage-stable/+/refs/heads/main-R85-13310.B/licenses/ECWPL>
- [gdal: `doc/source/drivers/raster/ecw.rst` line 11](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/ecw.rst#L11)
- [dexvert](https://github.com/Sembiance/dexvert)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 141
- <https://github.com/itamarwe/ecw2tiff/blob/main/docs/SPEC.md>
- <https://github.com/itamarwe/ecw2tiff/tree/main/tests/data>
- [gdal: `doc/source/drivers/raster/ecw.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/ecw.rst)
- [Wikipedia: ECW (file format)](https://en.wikipedia.org/wiki/ECW_%28file_format%29)
