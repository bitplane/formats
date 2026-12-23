---
id: imspector-dbl
name: "Imspector DBL"
also_known_as: []
kinds: ["raster", "scientific or geospatial"]
extensions: ["dbl"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# Imspector DBL

Measured data from old versions of Imspector, a program for running microscopes. It was used to pass data to other programs. The makers now advise against it, and OBF took its place.

## How to recognise it

By the extension `.dbl`. There is no signature.

## Versions and variants

Only one layout is described.

## What opens it

| Program | What it does |
|---|---|
| OmasIo, the makers' library | reads and writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Imspector documentation: file formats](https://imspectordocs.readthedocs.io/en/latest/fileformat.html): the makers' own description

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Imspector MSR and OBF](../i/imspector-msr-obf.md): the formats that took its place

## Technical specification

From the makers' description. A header of 128 bytes comes first. The four sizes are not in order.

| Offset | What it is |
|---|---|
| 0 | pixels in the third dimension (res[2]) |
| 2 | res[1] |
| 4 | res[0] |
| 6 | res[3] |
| 8, 12, 16, 20 | the lengths of the same four, as 32-bit floats |
| 24 | 1 if the data are 32-bit floats; otherwise they are 64-bit |

The pixel counts are 16-bit numbers with the high byte first. The lengths and the data have the low byte first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://imspectordocs.readthedocs.io/en/latest/fileformat.html>
