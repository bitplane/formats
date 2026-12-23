---
id: arriraw
name: "ARRIRAW"
also_known_as: ["ARI"]
kinds: ["camera raw"]
extensions: ["ari", "mxf"]
mime_types: []
platforms: []
developers: ["Arri"]
first_released: "~2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ARRIRAW

Unprocessed pictures from Arri's digital film cameras. Each file is one frame of a film, with the sensor's data as it was recorded.

## How to recognise it

The file starts with `ARRI` and `12 34 56 78`. The extension is `.ari`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Single files (`.ari`) | 16 August 2014 | The published description, SMPTE RDD 30 | [SMPTE](https://pub.smpte.org/doc/rdd30/) |
| MXF/ARRIRAW (`.mxf`) | not found | All frames of a clip in one MXF file; the ALEXA Mini LF and ALEXA 35 write only this | [Arri's FAQ](https://web.archive.org/web/20240810213807/https://www.arri.com/en/learn-help/learn-help-camera-system/pre-postproduction/file-formats-data-handling/arriraw-faq) |

## What opens it

| Program | What it does |
|---|---|
| rawloader (Rust) | decodes the picture: its source unpacks the 12-bit data using the size and offset in the header; it opens only camera models on its own list |
| dcraw | partial: any .ari file that starts "ARRI", but it assumes the data begin at byte 4096 and has no code for the HDE packing; no camera list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ARRIRAW FAQ](https://web.archive.org/web/20240810213807/https://www.arri.com/en/learn-help/learn-help-camera-system/pre-postproduction/file-formats-data-handling/arriraw-faq), archived copy of Arri's page
- [SMPTE RDD 30](https://pub.smpte.org/doc/rdd30/): ARRIRAW image file structure, 2014
- [rawloader: `ari.rs`](https://github.com/pedrocr/rawloader/blob/master/src/decoders/ari.rs), a short reader in Rust

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From rawloader's source. Numbers are little-endian. The offset of the picture is at 8, the width at 20 and the height at 24, 4 bytes each. Three factors for white balance are at 100 as decimal numbers, and the camera's name is at 668. Pixels have 12 bits, packed into 4-byte groups with one colour per pixel.

## Open questions and notes

- HDE is a lossless packing of ARRIRAW that makes files about 60% of the size. Single files packed this way have the extension `.arx` and the same header, by Arri's FAQ. No open reader for it was found.

## Sources

- Date: no source; [Wikipedia](https://en.wikipedia.org/wiki/Arriflex_D-20) dates the D-20 camera to November 2005
- <https://github.com/pedrocr/rawloader/blob/master/src/decoders/ari.rs>
- <https://raw.githubusercontent.com/ncruces/dcraw/master/dcraw.c>
- [SMPTE RDD 30](https://pub.smpte.org/doc/rdd30/)
- [Arri: ARRIRAW FAQ](https://web.archive.org/web/20240810213807/https://www.arri.com/en/learn-help/learn-help-camera-system/pre-postproduction/file-formats-data-handling/arriraw-faq), archived copy
- [TrID definitions](https://mark0.net/soft-trid-e.html): `ARRIRAW image`, from 15 files
