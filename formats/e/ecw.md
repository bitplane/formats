---
id: ecw
name: "ECW"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ecw"]
mime_types: []
platforms: []
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "ECW"
  pronom: ["fmt/371"]
  wikidata: []
  loc: []
  dexvert: ["enhancedCompressedWavelet"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# ECW

ECW (Enhanced Compression Wavelet) is a proprietary [wavelet-compressed](https://fileformats.archiveteam.org/wiki/Wavelet_compression) image file format intended for use with geospatial imagery.

See also [ERDAS](https://fileformats.archiveteam.org/wiki/ERDAS).

## How to recognise it

Names other tools give it: `Enhanced Compressed Wavelet`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Enhanced Compression Wavelet | not given | [fmt/371](https://pronom.nationalarchives.gov.uk/fmt/371) |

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

- Notes: byte-level decoding specification for v1 to v3 (23 KB) in ecw2tiff; it does not say how the specification was obtained

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/ECW_%2528file_format%2529)
- [ECW Format (archived)](https://web.archive.org/web/20111110220520/<http://www.erdas.com/products/ecw/ecw/details.aspx)>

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

Not written yet.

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
