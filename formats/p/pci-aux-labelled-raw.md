---
id: pci-aux-labelled-raw
name: "PCI .aux labelled raw"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["aux"]
mime_types: []
platforms: []
developers: ["PCI Geomatics"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# PCI .aux labelled raw

A raw raster file with a small text file beside it, ending in `.aux`, that says how to read it. It comes from PCI, a maker of remote sensing software.

## How to recognise it

The `.aux` file is text and has a line starting `AuxilaryTarget:` (spelled that way), which names the raster file.

## Versions and variants

No versions are recorded. GDAL's source notes that PCI now seems to write `.aux` files without a `RawDefinition` line in some cases.

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads, writes and creates; 8-bit, unsigned and signed 16-bit and 32-bit floating point; ignores georeferencing and other metadata |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL: PAux driver](https://gdal.org/drivers/raster/paux.html), which links to PCI's own description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCIDSK](../p/pcidsk.md): the same company's main format

## Technical specification

The raster file is plain data. In the `.aux` file, a `RawDefinition` line describes the whole raster and one `ChanDefinition` line describes each channel.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdal: `doc/source/drivers/raster/paux.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/paux.rst)
- [gdal: `frmts/raw/pauxdataset.cpp`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/frmts/raw/pauxdataset.cpp#L536)
