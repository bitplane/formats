---
id: leica-ads-strip-image
name: "Leica ADS strip image"
also_known_as: ["ADS40", "ADS80", "ADS100"]
kinds: ["raster"]
extensions: ["sup", "ads", "odf"]
mime_types: []
platforms: []
developers: ["Leica"]
first_released: "<=2002"
date_basis: "sourced limit: the ADS40 was in use in November 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# Leica ADS strip image

Aerial pictures from Leica's ADS cameras. Such a camera is a line scanner: each sensor line records one long strip while the plane flies. A small text file ties the parts of a strip together.

## How to recognise it

Start with the `.sup` file. It is ASCII text with names such as `IMAGE_FILE_NAME` and `ORIGINAL_ORIENTATION`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Catalyst and other PCI Geomatics programs | read it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PCI Geomatics: ADS40, ADS80 and ADS100](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/ADS4080.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The full layout wasn't found. The files are:

| File | Contents |
|---|---|
| `.sup` | text; names of the other files |
| `.ads`, `.tif` | the picture, possibly split into several blocks |
| `.cam` | geometry and brightness calibration of one sensor line |
| `.odf` | position and direction of the camera for every scan line |
| `.odf.adj` | the same after correction |

`ORIGINAL_CALIBRATION` names the calibration file. `ADJUSTED_ORIENTATION` is optional. The paths in the `.sup` file may be absolute; readers often have to repair them after a move.

## Open questions and notes

None recorded yet.

## Sources

- Date: [A NASA report on the ADS40](https://archive.org/details/NASA_NTRS_Archive_20050160949): pictures taken with it from November 2002 on
- [PCI Geomatics: ADS40, ADS80 and ADS100](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/ADS4080.html)
