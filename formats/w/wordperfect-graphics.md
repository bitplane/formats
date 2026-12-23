---
id: wordperfect-graphics
name: "WordPerfect Graphics"
also_known_as: []
kinds: ["vector"]
extensions: ["wpg"]
mime_types: []
platforms: []
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "WordPerfect Graphics"
  pronom: ["x-fmt/395", "fmt/1042"]
  wikidata: []
  loc: []
  dexvert: ["wpg"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# WordPerfect Graphics

WordPerfect Graphics (WPG) is an image file format associated with the [WordPerfect](https://fileformats.archiveteam.org/wiki/WordPerfect) word processor. Other names for it include WordPerfect Graphics Metafile and WordPerfect bitmap. The word Corel may also appear in the name.

WPG is fundamentally a vector format, but it was often used as a wrapper for a single raster image. Vector and "raster" WPG images are both common.

## How to recognise it

Some or all WPG files begin with bytes `FF 'W' 'P' 'C' 10 00 00 00 01 16 01 00 ?? ?? 00 00`.

Some later WPG files can be contained in the ["OLE2" document container format](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File).

Names other tools give it: `WordPerfect Graphics bitmap`, `WordPerfect graphic image`, `WordPerfect graphics`, `Wordperfect Bild (WPG) Datei`, `deark: wpg`, `Word Perfect Bitmap :wpg:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| WordPerfect Graphics Metafile | 1.0 | [x-fmt/395](https://pronom.nationalarchives.gov.uk/x-fmt/395) |
| WordPerfect Graphics Metafile | 2.0 | [fmt/1042](https://pronom.nationalarchives.gov.uk/fmt/1042) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| deark | stored pictures only |
| XnView | stored pictures only |
| keyViewPro (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |
| canvas5 (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Scribus](../s/scribus.md)
- [libwpg](http://libwpg.sourceforge.net/)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Inkscape](http://inkscape.org/)

## Documentation

- Specification: <https://archive.org/details/mac_Graphics_File_Formats_Second_Edition_1996/page/n989/mode/2up>

### More links

- [WordPerfect Graphics Metafile File Format Summary](https://www.fileformat.info/format/wpg/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- <http://cd.textfiles.com/wildcatgold/word/> → wpart_*.zip, wpg_*.zip
- <http://cd.textfiles.com/simtel/simtel9206/MSDOS/WORDPERF/> → CPG?.ZIP, WP50ART?.ZIP
- <http://cd.textfiles.com/powerpakgold/WP/> ... (see the [index](http://cd.textfiles.com/powerpakgold/WP/DIRX.LST))
- <http://www.fileformat.info/format/wpg/sample/index.htm>
- <http://cd.textfiles.com/clipart1996/> → [HOLI](http://cd.textfiles.com/clipart1996/HOLI/OTHER/), [SPORTS](http://cd.textfiles.com/clipart1996/SPORTS/OTHER/), [TRANSP](http://cd.textfiles.com/clipart1996/TRANSP/OTHER/), etc.
- [GCATWP32.ZIP](http://cd.textfiles.com/simtel/simtel9703/disk1/DISC1/WORDPERF/GCATWP32.ZIP), [WCLIP11.ZIP](http://cd.textfiles.com/simtel/simtel9703/disk1/DISC1/WORDPERF/WCLIP11.ZIP)
- [WordPerfect Clip Art Samples](https://archive.org/download/word-perfect-clip-art-premium-mac-win-1994/WordPerfect_ClipArt_Premium_MacWin_1994.iso/)
- [dexvert samples: wpg](https://sembiance.com/fileFormatSamples/image/wpg/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats) states that WPG is a [big-endian](https://fileformats.archiveteam.org/wiki/Endianness) format, but that is incorrect. WPG is mainly a little-endian format; it also has a variable-length integer format that sometimes uses a mixed-endian format.

### Format Specifications

- [WPG format description from the "Encyclopedia of graphics file formats"](https://archive.org/details/mac_Graphics_File_Formats_Second_Edition_1996/page/n989/mode/2up)
- [WordPerfect 6.0 Format SDK, includes section on WPG 2.0.](http://www.columbia.edu/~em36/wpdos/WP6FileFormatSDK.zip)
- [Corel WordPerfect® Graphics (WPG) File Format](https://web.archive.org/web/20010405103731/<http://www.corel.com/partners_developers/ds/CO32SDK/docs/ff/B_1GRAPH.HTM)>

## Open questions and notes

- ImageMagick reads the bitmap and embedded PostScript records of both levels, not the drawing records

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WordPerfect_Graphics), CC0
- [dexvert: `src/format/image/wpg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/wpg.js)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 826
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 484
- [im: `coders/wpg.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/wpg.c)
