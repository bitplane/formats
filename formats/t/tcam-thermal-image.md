---
id: tcam-thermal-image
name: "tCam thermal image"
also_known_as: ["tjsn", "tmjsn"]
kinds: ["raster image", "animation"]
extensions: ["tjsn", "tmjsn"]
mime_types: []
platforms: []
developers: ["Dan Julio"]
first_released: "<=2021"
date_basis: "sourced limit: the example in the maker's description is dated 2021, [readme of the desktop program](https://github.com/danjulio/tCam/blob/f8a72cb7c58c9af87bbcfae396cd527e1725da36/DesktopApp/readme.md)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader"]
---

# tCam thermal image

Pictures from the tCam heat cameras, small open-source cameras with a Lepton sensor from FLIR. Each pixel is a temperature. The file is plain JSON text.

## How to recognise it

The text starts with `{` and `"metadata"`, and has an entry called `radiometric`.

## Versions and variants

| Ending | Content |
|---|---|
| `.tjsn` | one picture |
| `.tmjsn` | a film: many pictures and a last part with times |

## What opens it

| Program | What it does |
|---|---|
| [tCam desktop program](https://github.com/danjulio/tCam/tree/f8a72cb7c58c9af87bbcfae396cd527e1725da36/DesktopApp) | shows and records pictures and films |
| [disp_file.py](https://github.com/danjulio/tCam/blob/f8a72cb7c58c9af87bbcfae396cd527e1725da36/python/examples/disp_file.py) (Python) | shows one picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Readme of the desktop program](https://github.com/danjulio/tCam/blob/f8a72cb7c58c9af87bbcfae396cd527e1725da36/DesktopApp/readme.md), section "File Formats"
- [Readme of the camera's program](https://github.com/danjulio/tCam/blob/f8a72cb7c58c9af87bbcfae396cd527e1725da36/tCam-Mini/firmware/readme.md), the content of a picture

## Samples

- The folder `sample_files` of the [desktop program](https://github.com/danjulio/tCam/tree/f8a72cb7c58c9af87bbcfae396cd527e1725da36/DesktopApp)

## Original software

None recorded yet.

## Related formats

- [FLIR FFF](../f/flir-fff.md): pictures of FLIR's own cameras

## Technical specification

From the maker's descriptions and Python example. No independent reader was found.

| Entry | Content |
|---|---|
| `metadata` | camera, model, version, time and date |
| `radiometric` | the pixels in Base64: 19,200 numbers of 16 bits |
| `telemetry` | the sensor's state in Base64: 240 numbers of 16 bits |

The picture has 160 × 120 pixels, row by row from the top. A pixel is a temperature above absolute zero in steps of 0.01 K, or 0.1 K when the sensor runs with low gain. If the camera's automatic contrast is on, the pixels are values of 8 bits without a temperature.

In a film the parts are separated by the byte `03`. The last part has an entry `video_info` with the start and end times and the number of pictures.

## Open questions and notes

- The byte order of the numbers isn't stated. The example program reads them in the order of the computer it runs on.

## Sources

- [Readme of the desktop program](https://github.com/danjulio/tCam/blob/f8a72cb7c58c9af87bbcfae396cd527e1725da36/DesktopApp/readme.md)
- [Readme of the camera's program](https://github.com/danjulio/tCam/blob/f8a72cb7c58c9af87bbcfae396cd527e1725da36/tCam-Mini/firmware/readme.md)
