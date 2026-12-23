---
id: aai
name: "AAI"
also_known_as: []
kinds: ["raster"]
extensions: ["aai"]
mime_types: []
platforms: []
developers: []
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AAI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["aai"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# AAI

AAI is a raster image file format associated with Dune HD media players. It is a simple uncompressed truecolor format, with support for alpha transparency.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [Dune Firmware Zone](http://dune-hd.com/firmware/misc/) → AAImageGen.exe
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [AAImageGen-README.txt](http://dune-hd.com/firmware/misc/AAImageGen-README.txt)

### More links

- [Dune HD website](http://dune-hd.com/)

## Samples

- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer) can create .AAI
- [dexvert samples: aai](https://sembiance.com/fileFormatSamples/image/aai/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have an 8-byte header containing the width and height, followed by the image data.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AAI), CC0
- [dexvert: `src/format/image/aai.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/aai.js)
