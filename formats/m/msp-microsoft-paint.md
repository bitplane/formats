---
id: msp-microsoft-paint
name: "MSP (Microsoft Paint)"
also_known_as: []
kinds: ["raster"]
extensions: ["msp"]
mime_types: []
platforms: ["PC"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "MSP (Microsoft Paint)"
  pronom: ["x-fmt/214", "fmt/912"]
  wikidata: []
  loc: []
  dexvert: ["msp"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# MSP (Microsoft Paint)

MSP (Microsoft Paint, or Windows Paint) is the native file format of the Paint application included with Microsoft Windows versions 1 and 2. It is a bi-level raster image format.

## How to recognise it

Version 1 files begin with signature bytes `44 61 6E 4D`.

Version 2 files begin with signature bytes `4C 69 6E 53`.

Names other tools give it: `Microsoft Paint bitmap`, `Microsoft Paint :msp:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft Paint | 1 | [x-fmt/214](https://pronom.nationalarchives.gov.uk/x-fmt/214) |
| Microsoft Paint | 2 | [fmt/912](https://pronom.nationalarchives.gov.uk/fmt/912) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| ffmpeg | decodes the picture |
| XnView | named in its format list, depth unknown |
| hiJaakExpress (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Microsoft Paint](https://fileformats.archiveteam.org/wiki/Microsoft_Paint) (Windows 3.1x version can convert to [a .bmp file](../b/bmp.md).)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (MSP version 2 only?)[[citation needed](http://en.wikipedia.org/wiki/WP:NEEDCITE)]
- [deark](https://entropymine.com/deark/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [Microsoft Paint File Format Summary](https://www.fileformat.info/format/mspaint/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- <http://www.fileformat.info/format/mspaint/sample/index.htm>
- [MSP1.ZIP](http://cd.textfiles.com/carousel344/024/MSP1.ZIP)
- [dexvert samples: msp](https://sembiance.com/fileFormatSamples/image/msp/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a 32-byte header.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MSP_(Microsoft_Paint)), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 494
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 278
- [dexvert: `src/format/image/msp.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/msp.js)
