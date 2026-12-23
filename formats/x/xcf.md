---
id: xcf
name: "XCF"
also_known_as: []
kinds: ["raster"]
extensions: ["xcf", "xcfgz", "xcfbz2"]
mime_types: []
platforms: []
developers: ["GIMP project"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "XCF"
  pronom: ["fmt/615"]
  wikidata: []
  loc: []
  dexvert: ["xcf"]
opened_by: "library"
status: researched
needs: []
---

# XCF

XCF is the native file format for [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) (GNU Image Manipulation Program). It supports all the possible information about an image, including layers and transparency, except for undo information (source: <http://docs.gimp.org/2.8/en/gimp-images-out.html>).

An XCF file may be compressed using [gzip](https://fileformats.archiveteam.org/wiki/gzip) or [bzip2](https://fileformats.archiveteam.org/wiki/bzip2) format. Such files usually use extension .xcf.gz, .xcfgz, .xcf.bz2, or .xcfbz2.

See [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) for additional GIMP formats and information.

## How to recognise it

The first 9 bytes of an XCF file are the ASCII string "`gimp xcf `".

Names other tools give it: `The GIMP image format`, `GIMP image format`, `GIMP XCF image data`, `Gimp Image File Format`, `image/x-xcf`, `Gimp XCF image file :xcf:`.

## Versions and variants

| Version | GIMP | Date | What changed |
|---|---|---|---|
| 0, 1 | 0.99.16 | December 1997 | first version; palettes |
| 2 | 1.3.10 | November 2002 | more ways to mix layers, and paths |
| 3 | 2.7.1 | June 2010 | groups of layers |
| 4 to 13 | 2.10.0 | April 2018 | more than 8 bits for each colour, zlib packing, files over 4 GB |
| 14 and later | 3.0.0 | March 2025 | several layers selected at once, and more |

PRONOM has one entry, [fmt/615](https://pronom.nationalarchives.gov.uk/fmt/615). CinePaint has its own format, also called XCF, which is different.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| xcf2png | separate converter |
| GIMP | reads and writes it as its own format |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [GIMP: Documentation of the XCF file format](https://developer.gimp.org/core/standards/xcf/)

## Samples

- [dexvert samples: xcf](https://sembiance.com/fileFormatSamples/image/xcf/)

## Original software

- [GIMP](https://www.gimp.org/), free software

## Related formats

- [GIMP brush](../g/gimp-brush.md)
- [OpenRaster](../o/openraster.md): an open format for swapping pictures with layers

## Technical specification

High byte first. After the signature come the version, the size, the kind of colours and a list of properties. Then come the places of the layers and channels in the file. Each layer has its own properties and is cut into tiles of 64x64 pixels. The tiles are packed with RLE or, in newer files, with zlib.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://developer.gimp.org/core/standards/xcf/>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XCF), CC0
- [dexvert: `src/format/image/xcf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xcf.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 174
