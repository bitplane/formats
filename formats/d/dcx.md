---
id: dcx
name: "DCX"
also_known_as: []
kinds: ["raster"]
extensions: ["dcx"]
mime_types: []
platforms: []
developers: ["Intel", "Digital Communications Associates"]
first_released: "<=1990"
date_basis: "sourced"
registry_ids:
  just_solve: "DCX"
  pronom: ["x-fmt/348"]
  wikidata: []
  loc: []
  dexvert: ["dcx"]
opened_by: "library"
status: researched
needs: ["date", "specification"]
---

# DCX

DCX is a file that holds several [PCX](../p/pcx.md) pictures. It is described in the Communicating Applications Specification by Intel and DCA, where it is one of the file types a fax board can send, one PCX per page.

## How to recognise it

Files begin with signature bytes `B1 68 DE 3A`.

Names other tools give it: `Multipage Zsoft Paintbrush Bitmap Graphics`, `DCX multi-page`, `Graphics Multipage PCX bitmap`, `deark: dcx`, `Zsoft Paintbrush :dcx:`.

## Versions and variants

No versions of the DCX wrapper are known. The specification that describes it is version 1.2, copyright 1988 to 1990.

PRONOM: [x-fmt/348](https://pronom.nationalarchives.gov.uk/x-fmt/348) (Multipage Zsoft Paintbrush Bitmap Graphics)

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads: all pages, up to 1,024 |
| ImageMagick | reads and writes |
| wuimg | decodes the picture |
| iio2png | decodes the picture |
| abydosconvert | decodes the picture |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| deark | extracts the PCX files as they are |
| Canvas 5, HiJaak Express, Pictview (run by dexvert) | other old programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DCA/Intel Communicating Applications Specification 1.2](http://www.martinreddy.net/gfx/2d/DCX.txt) (pages 53 to 55)
- [PCX File Format Summary](https://www.fileformat.info/format/pcx/egff.htm), from the Encyclopedia of Graphics File Formats (includes information about DCX)
- [DCXHEAD.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FPCX%2FDCXHEAD.C) and [DCX2PCX.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FPCX%2FDCX2PCX.C) and [PCX2DCX.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FPCX%2FPCX2DCX.C): code in C that reads the header, unpacks and makes DCX files, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <http://cd.textfiles.com/bhawk1197/FAX/FAX_N523.ZIP> → SAMPLE.DCX
- [input.dcx](http://trac.imagemagick.org/browser/ImageMagick/branches/ImageMagick-6/PerlMagick/t/input.dcx) (PerlMagick test file)
- [dexvert samples: dcx](https://sembiance.com/fileFormatSamples/image/dcx/)

## Original software

None recorded yet.

## Related formats

- [PCX](../p/pcx.md): stored inside

## Technical specification

What the ArchiveTeam wiki says:

### Format

DCX files begin with a 4-byte signature.

Following that is a list of up to 1023 4-byte file offsets, terminated by an offset of 0.

Following that are the individual images, stored as embedded [PCX](../p/pcx.md) files. The first one usually starts at file offset 4100 (0x1004).

## Open questions and notes

1990 is the last copyright year of the specification that describes DCX. Whether it was already in the 1988 first version was not found.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DCX), CC0
- [dexvert: `src/format/image/dcx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dcx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 506
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 199
- Date: [CAS 1.2](http://www.martinreddy.net/gfx/2d/DCX.txt), copyright 1988, 1989, 1990
- [Pillow: `src/PIL/DcxImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/DcxImagePlugin.py)
- [ImageMagick: `coders/pcx.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pcx.c)
- [deark: `modules/pcx.c` line 773](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pcx.c#L773)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
