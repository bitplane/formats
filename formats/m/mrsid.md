---
id: mrsid
name: "MrSID"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sid"]
mime_types: ["image/x-mrsid"]
platforms: []
developers: ["LizardTech"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=1998"
registry_ids:
  just_solve: "MrSID"
  pronom: ["fmt/392"]
  wikidata: []
  loc: ["fdd000031", "fdd000184"]
  dexvert: ["mrSIDImage"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["date", "versions", "specification"]
---

# MrSID

MrSID stands for Multi-resolution Seamless Image Database.  MrSID uses a [wavelet-based compression](https://fileformats.archiveteam.org/wiki/Wavelet_compression) scheme and file format developed and patented by LizardTech designed to enable portability of massive bit-mapped (raster) images.  As of November 2012, the current generation of MrSID is Generation 4 (MG4).

## How to recognise it

Names other tools give it: `LizardTech MrSID photo`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| MrSID Image Format (Multi-resolution Seamless Image Database) | not given | [fmt/392](https://pronom.nationalarchives.gov.uk/fmt/392) |

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder for 8-bit MG2, MG3 and MG4 plus 16-bit MG4 without the colour transform; other layouts refused; the project says it is exact or within 1 level against published rasters; not independently checked |
| ImageMagick | needs a closed SDK: only hands .sid to the external program mrsidgeodecode (MrSIDDecodeDelegate) |
| GDAL | needs a closed SDK: needs Extensis' MrSID Decode SDK, which "is not free software" |
| mrsiddecode | needs a closed SDK: closed command-line tool from the SDK's owner |
| XnView | needs a closed or Windows-only part |

PNGCrushCS says its layout came from: real sample files (plus decodes others published).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [LizardTech MG4 Decode SDK](http://www.lizardtech.com/developer/) Permits reading of MrSID files.

## Documentation

- Notes: never published by the owner; a reverse-engineered specification of about 100 KB is in PNGCrushCS

## Samples

- [dexvert samples: mrSIDImage](https://sembiance.com/fileFormatSamples/image/mrSIDImage/)
- 24 lossless MG3 files plus other MG2 and MG3 files on the GDAL download server

## Original software

- Where: the Decode SDK is a free download under a licence that forbids reverse engineering
- Exports: GDAL with the closed SDK converts to GeoTIFF

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Wikipedia still says there is no open-source implementation
- PNGCrushCS (created April 2025) post-dates that

## Sources

- Date: <https://www.loc.gov/preservation/digital/formats/fdd/fdd000184.shtml>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MrSID), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/MrSid>
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- [gdal: `doc/source/drivers/raster/mrsid.rst` line 19](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/mrsid.rst#L19)
- [dexvert](https://github.com/Sembiance/dexvert)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 285
- <https://download.osgeo.org/gdal/data/mrsid/>
- <https://github.com/Hawkynt/PNGCrushCS/blob/main/Hawkynt.FileFormats.Images/IMG.md>
- [gdal: `doc/source/drivers/raster/mrsid.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/mrsid.rst)
- <https://en.wikipedia.org/wiki/MrSID>
