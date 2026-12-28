---
id: fit-image
name: "FIT image"
also_known_as: []
kinds: ["raster"]
extensions: ["fit"]
mime_types: []
platforms: ["IRIX"]
developers: ["Silicon Graphics"]
first_released: "<=2000"
date_basis: "sourced limit: XnView's format list of January 2000 names it; our estimate without a source: perhaps 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fitImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# FIT image

FIT is a picture format by Silicon Graphics, for its ImageVision library. Its manual calls it "primarily intended as a programming example". Large pictures are stored in pages, so that parts can be read quickly.

## How to recognise it

Extension `.fit`. Files begin with `IT01` or `IT02`. [FITS](../f/flexible-image-transport-system.md) files can also use `.fit`.

Names other tools give it: `FIT :fit:`.

## Versions and variants

| Signature | Source |
|---|---|
| `IT01` | GDAL, sample |
| `IT02` | GDAL |

## What opens it

| Program | What it does |
|---|---|
| GDAL up to 3.10 | read and wrote it; the driver was taken out in 3.11 |
| PNGCrushCS (C#) | decodes the picture: `IT01`, worked out from one sample |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL 3.8: FIT driver](https://github.com/OSGeo/gdal/tree/v3.8.0/frmts/fit), source code
- [iflFIT manual page](https://nixdoc.net/man-pages/IRIX/man3/iflFIT.3.html) (did not answer when tried again)

## Samples

- [dexvert samples: fitImage](https://sembiance.com/fileFormatSamples/image/fitImage/)
- begins "IT01"

## Original software

- [ImageVision Library 3.2 Development Option](https://archive.org/details/SGIImageVisionLibrary32DevelopmentOption): for IRIX, disc image
- [ImageVision Library 3.2.1 Development Option](https://archive.org/details/sgi_ImageVision_Library_3.2.1_Development_Option_for_IRIX_6.5): for IRIX 6.5, disc image

## Related formats

None recorded yet.

## Technical specification

From GDAL's source: big-endian. The signature and version, the size in width, height, depth and channels, the kind of numbers, the order of the channels, the colour model, the size of a page, the smallest and largest value, and the place of the first page.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20000118231501/http://perso.wanadoo.fr:80/pierre.g/html/formatsgb.html), archived 18 January 2000
- <https://raw.githubusercontent.com/OSGeo/gdal/v3.8.0/frmts/fit/fitdataset.cpp>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/It01`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/It01)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 146
- <https://nixdoc.net/man-pages/IRIX/man3/iflFIT.3.html>
- [GDAL 3.8: `fit.h`](https://github.com/OSGeo/gdal/blob/v3.8.0/frmts/fit/fit.h)
- [GDAL: `NEWS.md`](https://github.com/OSGeo/gdal/blob/bf34355adae35472d26f01063f821af73e3c9d79/NEWS.md)
