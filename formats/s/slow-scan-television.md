---
id: slow-scan-television
name: "Slow-scan television"
also_known_as: []
kinds: ["raster"]
extensions: ["hrz"]
mime_types: []
platforms: []
developers: []
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Slow-scan television"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["slowScanTelevision"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Slow-scan television

Slow-scan television is an image file format whose origin is unclear but it might originate from Ham Radio Deluxe first released in 2003. It's undoubtedly related to the Slow-scan television (SSTV) image transmission method used in amateur radio. SSTV can be described as an analogue protocol and digital data is often converted directly into a sound file (such as WAV).

Its name is punctuated and capitalized in various ways, sometimes with a capital V: "Slow Scan TeleVision". It might also be called HRZ.

The image format is a simple RGB [raw bitmap](../r/raw-bitmap.md) format. The image dimensions are 256×240 pixels. A file is 184320 bytes in size.

## How to recognise it

Names other tools give it: `Slow Scan Television :hrz:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "HRZ")
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)

## Documentation

### More links

- [Slow-scan television](https://en.wikipedia.org/wiki/Slow-scan_television)

## Samples

- [dexvert samples: slowScanTelevision](https://sembiance.com/fileFormatSamples/image/slowScanTelevision/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- one fixed size, 256 by 240

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Slow-scan_television>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Slow-scan_television), CC0
- [dexvert: `src/format/image/slowScanTelevision.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/slowScanTelevision.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 410
- [im: `coders/hrz.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/hrz.c)
