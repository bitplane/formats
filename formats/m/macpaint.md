---
id: macpaint
name: "MacPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["mac", "pntg", "pic"]
mime_types: []
platforms: ["Macintosh"]
developers: ["Claris, Apple Inc."]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "MacPaint"
  pronom: ["x-fmt/161"]
  wikidata: []
  loc: []
  dexvert: ["macPaint"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# MacPaint

MacPaint is the native image format of the MacPaint paint program for Apple Macintosh.

Images are always bi-level, 576×720 pixels in size, and use [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) compression.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| MacPaint Image | 1 | [x-fmt/161](https://pronom.nationalarchives.gov.uk/x-fmt/161) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| ImageMagick | reads |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| netpbm macptopbm | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| powerpaint | separate converter |
| imconv (SDSC) | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |
| keyViewPro (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |
| canvas5 (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): macptopbm. Use the `-extraskip 128` option if the file has a MacBinary header.
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)
- [deark](https://entropymine.com/deark/)
- [CloudPaint: online MacPaint simulator](http://www.cloudpaint.com/client/index.php)
- [MacPaint and QuickDraw Source Code](http://www.computerhistory.org/atchm/macpaint-and-quickdraw-source-code/), at the Computer History Museum
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor) (supports MacPaint files with 512 and 640 offset)

## Documentation

- [Technical Note PT 24](http://www.idea2ic.com/File_Formats/macpaint.pdf)
- [Picture format docs (of a number of formats including MAC)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)

### More links

- [Macintosh Paint](https://www.fileformat.info/format/macpaint/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [MacPaint](https://en.wikipedia.org/wiki/MacPaint)

## Samples

- <http://www.fileformat.info/format/macpaint/sample/index.htm>
- <http://cd.textfiles.com/vgaspectrum/mac/>
- <http://cd.textfiles.com/carousel344/PIC/>
- <http://cd.textfiles.com/clipart1996/GRAPHICS/OTHER/>
- [CHRISTIE.MAC](https://www.dan.info/sampledata/CHRISTIE.MAC)
- <http://whatis.rest7.com/how-to-open-mac-file>
- [dexvert samples: macPaint](https://sembiance.com/fileFormatSamples/image/macPaint/)

## Original software

None recorded yet.

## Related formats

- [FMAC2COM](../f/fmac2com.md)
- [MacBinary](https://fileformats.archiveteam.org/wiki/MacBinary)
- [PackBits](https://fileformats.archiveteam.org/wiki/PackBits)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Some MacPaint files begin with a 128-byte [MacBinary](https://fileformats.archiveteam.org/wiki/MacBinary) header; others do not. The next 512 bytes have little or no significance to most applications (they contain a version number, and usually a set of brush patterns). The pixel data starts at offset 512, or 640 if there is a MacBinary header.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q28206528>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MacPaint), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 428
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/macPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/macPaint.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 261
