---
id: photodeluxe
name: "PhotoDeluxe"
also_known_as: []
kinds: ["raster"]
extensions: ["pdd"]
mime_types: []
platforms: []
developers: ["Adobe"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "PhotoDeluxe"
  pronom: ["x-fmt/167"]
  wikidata: []
  loc: []
  dexvert: ["photoDeluxeImage"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# PhotoDeluxe

PhotoDeluxe is a discontinued raster graphics editor from Adobe. Its native PDD file format is a subformat and extension of Photoshop [PSD](../p/psd.md) format. The extent to which it is compatible with PSD is unclear.

## How to recognise it

PDD files look like [PSD](../p/psd.md) files. The [Image Resources](https://fileformats.archiveteam.org/wiki/Photoshop_Image_Resources) segment may contain some blocks with a signature of "PHUT", instead of the usual "8BIM".

Names other tools give it: `Adobe Photoshop Elements (PhotoDeluxe) image`, `Adobe Photoshop Document :pdd:`.

TrID's definition, made from 124 files, starts with the same `8BPS` as PSD and expects three channels of 8 bits in RGB.

## Versions and variants

| Program version | Date | Source |
|---|---|---|
| 1.0 | 1996, Mac and Windows | [Wikipedia](https://en.wikipedia.org/wiki/Adobe_PhotoDeluxe) |
| 2.0 | 1997 | same |
| 3.0 Home Edition | 1998 | same |
| Home Edition, called 4.0 | 1999 | same |

Whether the file changed between them is not recorded. PRONOM: [x-fmt/167](https://pronom.nationalarchives.gov.uk/x-fmt/167), Adobe PhotoDeluxe.

## What opens it

| Program | What it does |
|---|---|
| iio2png | decodes the picture |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Adobe PhotoDeluxe - Win31-Mac](https://archive.org/details/Adobe_PhotoDeluxe_-_Win31-Mac_Eng) - CD from archive.org
- [Adobe PhotoDeluxe 4.1 and Adobe Photoshop 5.0LE](https://archive.org/details/Adobe_PhotoDeluxe_4.1_and_Adobe_Photoshop_5.0LE_Adobe_2000) - CD from archive.org

## Documentation

### More links

- [Adobe PhotoDeluxe](https://en.wikipedia.org/wiki/Adobe_PhotoDeluxe)

## Samples

- [dexvert samples: photoDeluxeImage](https://sembiance.com/fileFormatSamples/image/photoDeluxeImage/)

## Original software

None recorded yet.

## Related formats

- [PSD](../p/psd.md): the format it is built on

## Technical specification

The same as [PSD](../p/psd.md), with extra blocks marked `PHUT` among the image resources. What those hold has not been described.

## Open questions and notes

- a PDD file is a PSD with a few extra blocks marked "PHUT", so PSD readers open it

## Sources

- Date: <https://www.wikidata.org/wiki/Q4683996>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PhotoDeluxe), CC0
- [dexvert: `src/format/image/photoDeluxeImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/photoDeluxeImage.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 335
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Adobe Photoshop Elements (PhotoDeluxe) image)
- <https://en.wikipedia.org/wiki/Adobe_PhotoDeluxe>
