---
id: fujifilm-raf
name: "Fujifilm RAF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["raf"]
mime_types: ["image/x-fuji-raf"]
platforms: []
developers: ["Fujifilm"]
first_released: "~2000"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["raf"]
opened_by: "library"
status: researched
needs: ["versions"]
---

# Fujifilm RAF

RAF is the raw photo format of Fujifilm's digital cameras. A file has a JPEG preview, a table of settings and the raw values from the sensor.

## How to recognise it

Extension `.raf`. Files begin with `FUJIFILMCCD-RAW` (libopenraw).

Names other tools give it: `Fujifilm Raw image`, `Fujifilm RAF raw image data`, `image/x-fuji-raf`.

## Versions and variants

Differs from camera to camera; a list was not made. X-Trans cameras have a different pattern of colours on the sensor, which the file describes.

## What opens it

| Program | What it does |
|---|---|
| LibRaw | decodes the picture |
| ImageMagick | reads through other raw libraries |
| abydosconvert, darktable | used by dexvert |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libopenraw: Fujifilm RAF](https://libopenraw.freedesktop.org/formats/raf/): the layout

## Samples

- [dexvert samples: raf](https://sembiance.com/fileFormatSamples/image/raf/)

## Original software

- Fujifilm cameras

## Related formats

None recorded yet.

## Technical specification

From libopenraw: after the signature and the camera's name comes a list of offsets and lengths, for the JPEG preview, the settings and the raw data. The settings are big-endian, each with a number and a length: `0x100` is the size of the sensor and `0x131` its colour pattern.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/FinePix_S1_Pro>
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/raf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/raf.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 164
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- [libopenraw: Fujifilm RAF](https://libopenraw.freedesktop.org/formats/raf/)
