---
id: wordperfect-graphics
name: "WordPerfect Graphics"
also_known_as: ["WPG"]
kinds: ["vector"]
extensions: ["wpg"]
mime_types: ["image/x-wpg"]
platforms: ["DOS", "Windows"]
developers: ["WordPerfect Corporation", "Corel"]
first_released: "<=1989"
date_basis: "sourced limit: version 1.0 was in WordPerfect 5.1 of 1989"
registry_ids:
  just_solve: "WordPerfect Graphics"
  pronom: ["x-fmt/395", "fmt/1042"]
  wikidata: []
  loc: []
  dexvert: ["wpg"]
opened_by: "library"
status: researched
needs: ["date"]
---

# WordPerfect Graphics

Drawings and pictures for WordPerfect, a word processor by WordPerfect Corporation, later by Corel. The format is made for drawings, but many files hold only one bitmap.

## How to recognise it

Files start with `FF 57 50 43` (`FF` and `WPC`). `01 16` follows at byte 8 and the version, `01 00` or `02 00`, at byte 10. Files from version 7 on can be inside a Microsoft Compound File.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0, WordPerfect 5.0 | not found | A drawing or a bitmap, not both | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/wpg/egff.htm), [x-fmt/395](https://pronom.nationalarchives.gov.uk/x-fmt/395) |
| 1.0, WordPerfect 5.1 | 1989 | Both can be in one file | as above |
| 2.0 | 1993 (WordPerfect 6.0) | New layout | [fmt/1042](https://pronom.nationalarchives.gov.uk/fmt/1042) |
| "7.0" | not found | Version 2 with small additions, such as textures; can be wrapped for OLE | [Corel (archived)](https://web.archive.org/web/20010405103731/http://www.corel.com/partners_developers/ds/CO32SDK/docs/ff/B_1GRAPH.HTM) |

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

### From the ArchiveTeam wiki

- [Scribus](../s/scribus.md)
- [libwpg](http://libwpg.sourceforge.net/)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- Specification: <https://archive.org/details/mac_Graphics_File_Formats_Second_Edition_1996/page/n989/mode/2up>

### More links

- [WordPerfect Graphics Metafile File Format Summary](https://www.fileformat.info/format/wpg/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [WordPerfect 5.1 Developer's Toolkit Manual](https://archive.org/details/wp-51-developers-toolkit) (1991, with pages of 1993), by the maker: the section DrawPerfect describes version 1 record by record
- [WordPerfect SDK Perfect Fit 1994](https://archive.org/details/wordperfectsdkperfectfit1994), the maker's disc for developers: `51PCSDK/WPGIF.INC` holds the structures and `DUMPWPG.EXE` lists the records of a file. Neither was opened for this page.

## Samples

- <http://cd.textfiles.com/wildcatgold/word/> → wpart_*.zip, wpg_*.zip
- <http://cd.textfiles.com/simtel/simtel9206/MSDOS/WORDPERF/> → CPG?.ZIP, WP50ART?.ZIP
- <http://cd.textfiles.com/powerpakgold/WP/> ... (see the [index](http://cd.textfiles.com/powerpakgold/WP/DIRX.LST))
- <http://cd.textfiles.com/clipart1996/> → [HOLI](http://cd.textfiles.com/clipart1996/HOLI/OTHER/), [SPORTS](http://cd.textfiles.com/clipart1996/SPORTS/OTHER/), [TRANSP](http://cd.textfiles.com/clipart1996/TRANSP/OTHER/), etc.
- [GCATWP32.ZIP](http://cd.textfiles.com/simtel/simtel9703/disk1/DISC1/WORDPERF/GCATWP32.ZIP), [WCLIP11.ZIP](http://cd.textfiles.com/simtel/simtel9703/disk1/DISC1/WORDPERF/WCLIP11.ZIP)
- [WordPerfect Clip Art Samples](https://archive.org/download/word-perfect-clip-art-premium-mac-win-1994/WordPerfect_ClipArt_Premium_MacWin_1994.iso/)
- [dexvert samples: wpg](https://sembiance.com/fileFormatSamples/image/wpg/)
- [VENUS.WPG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FWPG%2FVENUS.WPG), [TRU256.WPG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FWPG%2FTRU256.WPG), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [WordPerfect 5.1 for DOS](https://archive.org/details/WordPerfect5.1.1989-11-06) (November 1989)
- [DrawPerfect 1.1 for DOS](https://winworldpc.com/product/drawperfect) (1990)

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From the Encyclopedia of Graphics File Formats, for version 1.

- A header of 16 bytes: the signature, the place of the first record, the kind of file, the version, and a number for a password that is never used.
- Records follow. Each has its kind (1 byte), its length and its data. The length is 1 byte. If that is `FF`, 2 bytes follow, the low byte first; if their top bit is set, the other 15 bits are the upper half of the length, and 2 more bytes are the lower half.
- The records are drawing commands, the colour map, bitmaps, or pieces of PostScript. Up to 256 colours can be used.

The book says that numbers have the high byte first. The ArchiveTeam wiki says this is wrong and that nearly all have the low byte first. ImageMagick reads them so.

From [ImageMagick](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/wpg.c), for version 1; numbers have 2 bytes:

- Record `0B`: a bitmap with width, height, bits per pixel (1, 2, 4, 8) and two resolutions, then the packed pixels.
- Record `14`: the same, but five numbers come before the width: rotation and the two corners of the place on the page.
- Record `0E`: the colour map, with its first number, the number after its last one, and red, green and blue for each, 1 byte each.

Rows go from top to bottom and are filled up to whole bytes. The packed bytes are:

| Byte | Meaning |
|---|---|
| `81` to `FF` | the next byte, as often as the lower 7 bits say |
| `80` | a count follows; that many bytes `FF` |
| `01` to `7F` | that many plain bytes follow |
| `00` | a count follows; the last row is repeated that many times |

A run can go on into the next row. In version 2 the bitmaps are packed in another way: there counts are stored minus 1, and more codes exist.

## Open questions and notes

- The description for WordPerfect 6.0, on columbia.edu, could not be reached by automated means (not checked).
- When WordPerfect 5.0 came out was not checked, so 1989 is only a limit.

## Sources

- Date, as a limit: [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/wpg/egff.htm)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WordPerfect_Graphics), CC0
- [dexvert: `src/format/image/wpg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/wpg.js)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 826
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 484
- [im: `coders/wpg.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/wpg.c)
- [Encyclopedia of Graphics File Formats: WPG](https://www.fileformat.info/format/wpg/egff.htm)
- [Corel: Presentations Graphics File Format (archived)](https://web.archive.org/web/20010405103731/http://www.corel.com/partners_developers/ds/CO32SDK/docs/ff/B_1GRAPH.HTM)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- [WordPerfect 5.1 Developer's Toolkit Manual](https://archive.org/details/wp-51-developers-toolkit)
