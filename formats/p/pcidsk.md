---
id: pcidsk
name: "PCIDSK"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pix"]
mime_types: []
platforms: []
developers: ["PCI Geomatics"]
first_released: "~1982"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "specification"]
---

# PCIDSK

The database file of PCI's EASI/PACE and Geomatica image analysis software. One file can hold image channels, vectors, colour tables and map references.

## How to recognise it

Begins with the characters `PCIDSK` and two spaces.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes; all pixel types; pixel, band, file and tiled layouts; run-length and JPEG compression in tiled files; reads vectors and built-in overviews. Lookup tables and ground control points are ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: PCIDSK driver](https://gdal.org/drivers/raster/pcidsk.html)
- [PCIDSK SDK](https://web.archive.org/web/20130730111701/http://home.gdal.org/projects/pcidsk/index.html) (archived; not opened, the archive was down)
- [PCI Geomatica on Wikipedia](https://en.wikipedia.org/wiki/PCI_Geomatica)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCI .aux labelled raw](../p/pci-aux-labelled-raw.md): the same company's label for plain raster files
- UNIDSK is the format that PCIDSK replaced. A variant, UNIDSK-VMS (`.uni`), was used by the Canada Centre for Remote Sensing. It holds 8 or 16 bits per pixel, line by line or band by band. CATALYST still [reads and updates it](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N293.html). Its layout was not found.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/pcidsk.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/pcidsk.rst)
- [gdal: `frmts/pcidsk/pcidskdrivercore.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/pcidsk/pcidskdrivercore.cpp#L28)
