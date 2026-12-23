---
id: wbmp
name: "WBMP"
also_known_as: []
kinds: ["raster"]
extensions: ["wbmp"]
mime_types: ["image/vnd.wap.wbmp"]
platforms: []
developers: ["Open Mobile Alliance"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "WBMP"
  pronom: ["fmt/497"]
  wikidata: []
  loc: []
  dexvert: ["wirelessBMP"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# WBMP

WBMP (Wireless Bitmap, or WAP Bitmap) is an image file format associated with WAP (Wireless Application Protocol). It stores uncompressed bi-level raster images.

## How to recognise it

Names other tools give it: `WAP bmp :wbmp:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Wireless Bitmap | not given | [fmt/497](https://pronom.nationalarchives.gov.uk/fmt/497) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| ImageMagick | reads and writes |
| image-extras | reads and writes |
| netpbm wbmptopbm | decodes the picture |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |
| powerpaint | separate converter |
| XnView | named in its format list, depth unknown |
| canvas (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pbmtowbmp, wbmptopbm
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [LibGD](http://libgd.bitbucket.org/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [WAP WAE Specification, Version 1.1](http://www.wapforum.org/what/technical/SPEC-WAESpec-19990524.pdf)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Wireless_Application_Protocol_Bitmap_Format)

## Samples

- [dexvert samples: wirelessBMP](https://sembiance.com/fileFormatSamples/image/wirelessBMP/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WBMP), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/wirelessBMP.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/wirelessBMP.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 483
