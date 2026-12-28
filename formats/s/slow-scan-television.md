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
status: researched
needs: ["original software"]
---

# Slow-scan television

A plain picture file of 256x240 pixels in RGB, called HRZ. The name comes from slow-scan television, a way to send still pictures over amateur radio. Who made the file format is not known.

## How to recognise it

No signature. The file is always 184,320 bytes long.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Rest7 Online Image Converter](https://web.archive.org/web/20151120235307/http://imageconverter.rest7.com/) (archived copy)

## Documentation

None found. The layout comes from ImageMagick.

## Samples

- [dexvert samples: slowScanTelevision](https://sembiance.com/fileFormatSamples/image/slowScanTelevision/)

## Original software

Not found. The titles of archive.org were searched for "slow scan" and "SSTV", for programs only. The file lists of the largest find show no HRZ picture and no program that names one. No site of the maker is known.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md)

## Technical specification

Red, green and blue, one byte each, top line first. ImageMagick reads the values as 0 to 63, a quarter of the usual range. There is no compression.

## Open questions and notes

- one fixed size, 256 by 240
- The wiki says that the format may come from Ham Radio Deluxe of 2003, but also that it existed by 1992. Both cannot be right.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Slow-scan_television>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Slow-scan_television), CC0
- [dexvert: `src/format/image/slowScanTelevision.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/slowScanTelevision.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 410
- [im: `coders/hrz.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/hrz.c)
