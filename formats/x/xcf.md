---
id: xcf
name: "XCF"
also_known_as: []
kinds: ["raster"]
extensions: ["xcf", "xcfgz", "xcfbz2"]
mime_types: []
platforms: []
developers: []
first_released: "~1997"
date_basis: "sourced"
registry_ids:
  just_solve: "XCF"
  pronom: ["fmt/615"]
  wikidata: []
  loc: []
  dexvert: ["xcf"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# XCF

XCF is the native file format for [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) (GNU Image Manipulation Program). It supports all the possible information about an image, including layers and transparency, except for undo information (source: <http://docs.gimp.org/2.8/en/gimp-images-out.html)>.

An XCF file may be compressed using [gzip](https://fileformats.archiveteam.org/wiki/gzip) or [bzip2](https://fileformats.archiveteam.org/wiki/bzip2) format. Such files usually use extension .xcf.gz, .xcfgz, .xcf.bz2, or .xcfbz2.

See [GIMP](https://fileformats.archiveteam.org/wiki/GIMP) for additional GIMP formats and information.

## How to recognise it

The first 9 bytes of an XCF file are the ASCII string "`gimp xcf `".

Names other tools give it: `The GIMP image format`, `GIMP image format`, `GIMP XCF image data`, `Gimp Image File Format`, `image/x-xcf`, `Gimp XCF image file :xcf:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Gimp Image File Format | not given | [fmt/615](https://pronom.nationalarchives.gov.uk/fmt/615) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| xcf2png | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [Specification of the XCF file format (draft)](http://git.gnome.org/browse/gimp/tree/devel-docs/xcf.txt)
The Wikipedia article says that the reference documentation is the source code for GIMP itself.

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/XCF_%2528file_format%2529)

## Samples

- [dexvert samples: xcf](https://sembiance.com/fileFormatSamples/image/xcf/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/XCF_(file_format)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XCF), CC0
- [dexvert: `src/format/image/xcf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xcf.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 174
