---
id: wbmp
name: "WBMP"
also_known_as: ["Wireless Bitmap", "WAP Bitmap"]
kinds: ["raster"]
extensions: ["wbmp", "wap", "wbm"]
mime_types: ["image/vnd.wap.wbmp"]
platforms: []
developers: ["WAP Forum"]
first_released: "<=1999"
date_basis: "sourced limit: the WAP specification of 24 May 1999 describes it"
registry_ids:
  just_solve: "WBMP"
  pronom: ["fmt/497"]
  wikidata: []
  loc: []
  dexvert: ["wirelessBMP"]
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# WBMP

Small black-and-white pictures for early mobile phones with WAP, a way to read simple web pages. The WAP Forum, an industry group, made the format.

## How to recognise it

Files start with two zero bytes. That is not enough to be sure, so check the size too.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Type 0 | not found | The only type in use: black and white, no packing | [Wikipedia: WBMP](https://en.wikipedia.org/wiki/Wireless_Application_Protocol_Bitmap_Format) |
| Any | not given | [fmt/497](https://pronom.nationalarchives.gov.uk/fmt/497) | PRONOM |

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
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

### From the ArchiveTeam wiki

- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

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

- One number for the type, always 0, and one zero byte.
- The width and the height. Each byte of these numbers holds 7 bits; the highest bit says that another byte follows.
- The pixels, 8 to a byte, line by line. Every line starts with a new byte. 0 is black and 1 is white.

## Open questions and notes

- PRONOM says that width and height take one byte each. That is true only for sizes below 128.

## Sources

- Date, as a limit: [WAP WAE Specification, Version 1.1](http://www.wapforum.org/what/technical/SPEC-WAESpec-19990524.pdf)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WBMP), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/wirelessBMP.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/wirelessBMP.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 483
- [Wikipedia: WBMP](https://en.wikipedia.org/wiki/Wireless_Application_Protocol_Bitmap_Format)
- [ImageMagick: `coders/wbmp.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/wbmp.c)
