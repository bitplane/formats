---
id: sun-icon
name: "Sun icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["ico", "icon", "pr", "cursor"]
mime_types: []
platforms: ["SunOS"]
developers: ["Sun Microsystems"]
first_released: "<=1985"
date_basis: "sourced limit: the date in a file quoted by the ArchiveTeam wiki"
registry_ids:
  just_solve: "Sun icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sunIcon"]
opened_by: "library"
status: researched
needs: []
---

# Sun icon

Sun icon is a raster image format, used for icons on some Sun operating systems.

Images are usually bi-level. 8-bit grayscale or palette color images are possible, but may not be portable (no palette is stored in the file).

## How to recognise it

Files usually begin with ASCII text "`/* Format_version=1`". Sometimes there's an SCCS comment before that, e.g. "`/*      @(#)black.cursor 85/08/19 1.1 SMI       */`

Names other tools give it: `Sun Icon/Cursor :icon:`, `Sun Icon/Cursor bitmap`, `Sun icon image data`.

## Versions and variants

The version in the header is always 1. Most icons are black and white. Icons with 8 bits per pixel exist, but the file has no palette.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm sunicontopnm | reads black and white icons, and 8-bit ones as grey; `pbmtosunicon` writes |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

### More links

- [Sun Icon File Format Summary](http://www.fileformat.info/format/sunicon/egff.htm)
- [ICON.H](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSUNICON%2FICON.H) and [ICONLOAD.H](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSUNICON%2FICONLOAD.H): header files of SunView, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20140314104953/http://www.fileformat.info/format/sunicon/sample/index.htm> (archived copy)
- <https://github.com/bitplane/sunos-icon-test-data>
- [dexvert samples: sunIcon](https://sembiance.com/fileFormatSamples/image/sunIcon/)
- [COLOR.ICO](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FSUNICON%2FCOLOR.ICO), [MONO.ICO](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FSUNICON%2FMONO.ICO), [SUN.ICO](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FSUNICON%2FSUN.ICO), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [Sun Raster](../s/sun-raster.md): Sun's format for larger pictures

## Technical specification

The header looks like this: `/* Format_version=1, Width=64, Height=64, Depth=1, Valid_bits_per_item=16 */`. The numbers after it start with `0x`, with a comma between them. With 16 bits per item, each number holds 16 pixels.

What the ArchiveTeam wiki says:

### Format

Sun icon files are entirely ASCII text. They have a header delimited by "`/*`" and "`*/`", followed by a comma-separated list of hexadecimal numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://fileformats.archiveteam.org/wiki/Sun_icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sun_icon), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/sunIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sunIcon.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 431
- <https://www.fileformat.info/format/sunicon/egff.htm>
- <https://netpbm.sourceforge.net/doc/sunicontopnm.html>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
