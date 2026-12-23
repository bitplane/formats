---
id: aai
name: "AAI"
also_known_as: ["Dune AAI"]
kinds: ["raster"]
extensions: ["aai"]
mime_types: []
platforms: ["Dune HD media players"]
developers: ["Dune HD"]
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AAI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["aai"]
opened_by: "library"
status: researched
needs: ["date"]
---

# AAI

The picture format that Dune HD media players use internally. It is plain uncompressed 32-bit colour with transparency.

## How to recognise it

There is no signature. The file is 8 bytes longer than width × height × 4, with width and height from 1 to 2047, which is a usable check. The extension is `.aai`.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| tomsViewer (run by dexvert, win7) | another old program |
| AAImageGen.exe (Windows, by Dune HD) | converts BMP, PNG, JPEG, PSD and others to AAI, and AAI to BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Also listed by the ArchiveTeam wiki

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

From Dune HD's own notes. All numbers are little-endian.

- 4 bytes: width
- 4 bytes: height
- width × height pixels of 4 bytes, uncompressed. ImageMagick reads the bytes as blue, green, red, alpha.

Alpha runs from 0 (clear) to 254 (solid); 255 is reserved and must not be written, so writers store 254 instead. The largest size is 2047 × 2047.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AAI), CC0
- [dexvert: `src/format/image/aai.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/aai.js)
- [AAImageGen-README.txt](http://dune-hd.com/firmware/misc/AAImageGen-README.txt), Dune HD
- [ImageMagick: `coders/aai.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/aai.c)
