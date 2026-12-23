---
id: pbm-pgm-ppm
name: "PBM / PGM / PPM (Netpbm)"
also_known_as: []
kinds: ["raster"]
extensions: ["pbm", "pgm", "ppm", "pnm"]
mime_types: []
platforms: []
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pbm", "pgm", "ppm"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# PBM / PGM / PPM (Netpbm)

No description yet.

## How to recognise it

Names other tools give it: `Portable BitMap`, `Portable Bitmap Image`, `image/x-portable-bitmap`, `piped pbm sequence (pbm_pipe)`, `Portable GrayMap bitmap (ASCII)`, `Portable GrayMap bitmap (binary)`, `Portable Grey Map`, `image/x-portable-graymap`, `piped pgm sequence (pgm_pipe)`, `Portable PixMap bitmap (Binary)`, `Portable PixMap bitmap (ASCII)`, `Portable Pixel Map`, `image/x-portable-pixmap`, `piped ppm sequence (ppm_pipe)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |
| paintDotNet (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://gdal.org/drivers/raster/pnm.html>

## Samples

- [dexvert samples: pbm](https://sembiance.com/fileFormatSamples/image/pbm/)
- [dexvert samples: pgm](https://sembiance.com/fileFormatSamples/image/pgm/)
- [dexvert samples: ppm](https://sembiance.com/fileFormatSamples/image/ppm/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Netpbm>
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers) ffmpeg decoder/demuxer list
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/pbm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pbm.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 354
- [dexvert: `src/format/image/ppm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ppm.js)
