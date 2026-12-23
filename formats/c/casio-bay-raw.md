---
id: casio-bay-raw
name: "Casio BAY raw"
also_known_as: ["BAY"]
kinds: ["camera raw"]
extensions: ["bay"]
mime_types: ["image/x-raw-casio"]
platforms: []
developers: ["Casio"]
first_released: "~2004"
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

# Casio BAY raw

The unprocessed picture from the sensor of Casio's digital cameras. The file has only the sensor's values and nothing about the camera.

## How to recognise it

There is no signature. Readers know the camera by the exact size of the file: 7,426,656 bytes mean an EX-P505, for example. The extension is `.bay`.

## Versions and variants

There are no versions. Each camera has its own size and way of storing the values.

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the picture: over fifty Casio cameras; the older ones only write raw through a "secret menu hack" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LibRaw: `identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp), with the table of sizes

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Casio CAM](../c/casio-cam.md): files of older Casio cameras

## Technical specification

From LibRaw's source. A table gives for each size the width and height, the edges to cut off, the order of the colours and the way the values are stored. Examples:

| Size in bytes | Camera | Pixels stored |
|---|---|---|
| 1,976,352 | QV-2000UX | 1632 × 1211 |
| 6,218,368 | QV-5700 | 2585 × 1924 |
| 10,834,368 | EX-Z750 | 3114 × 2319 |
| 15,499,264 | EX-Z1050 | 3754 × 2752 |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [libraw: `src/tables/cameralist.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/tables/cameralist.cpp)
- [LibRaw: `identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp)
