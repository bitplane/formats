---
id: rollei-rdc
name: "Rollei RDC"
also_known_as: []
kinds: ["camera raw"]
extensions: ["rdc"]
mime_types: []
platforms: []
developers: ["Rollei"]
first_released: "<=2002"
date_basis: "sourced; the year of the d530 flex"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples", "original software"]
---

# Rollei RDC

Raw pictures, straight from the sensor, from the Rollei d530 flex, a digital camera from 2002. One picture takes about 6.5 MB.

## How to recognise it

Begins with the text `DSC-Image`. The extension is `.rdc`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the picture, and the small preview. It names every such file a d530 flex |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Rollei.

- [Rollei d530 flex](https://www.ephotozine.com/article/five-million-pixel-rollei-d530-flex-announced-1026), ePHOTOzine, 25 September 2002: news that names the format

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no program for this camera, and the web archive's list for rollei.de could not be read.

## Related formats

None recorded yet.

## Technical specification

From LibRaw's source. The file begins with lines of text, each a name, `=` and a value. The last line begins with `EOHD`.

| Name | Meaning |
|---|---|
| `DAT`, `TIM` | date and time |
| `X`, `Y` | size of the picture |
| `TX`, `TY` | size of the preview |
| `HDR` | where the preview begins |
| `ORI` | how the camera was held |

The preview has 2 bytes per pixel. The picture follows it, with 10 bits per pixel. Eight pixels take 10 bytes, but the last three of them belong to a place in the second part of the picture. The 10 bytes are five numbers of 2 bytes, high byte first. The lowest 10 bits of each are the next pixel of the first part. The highest 6 bits of all five together are 30 bits, which are the next three pixels of the second part, the first in the highest bits. The second part begins at pixel width × height × 5 ÷ 8.

## Open questions and notes

- An older camera, the d30 flex, was shown in 1998. Whether its files are the same was not found.

## Sources

- [libraw: `src/metadata/misc_parsers.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/misc_parsers.cpp)
- Date: <https://www.ephotozine.com/article/five-million-pixel-rollei-d530-flex-announced-1026>
- [LibRaw: `src/decoders/decoders_dcraw.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/decoders/decoders_dcraw.cpp)
