---
id: coreldraw
name: "CorelDRAW"
also_known_as: ["CDR"]
kinds: ["vector"]
extensions: ["cdr", "cdt", "cdx", "cpx", "csl", "pat", "cdrt"]
mime_types: ["application/x-vnd.corel.draw.template+zip", "application/x-vnd.corel.zcf.draw.template+zip"]
platforms: ["Windows"]
developers: ["Corel"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "CorelDRAW"
  pronom: ["fmt/467", "fmt/466", "x-fmt/379", "fmt/465", "fmt/464", "x-fmt/29", "x-fmt/291", "x-fmt/292", "fmt/1924", "x-fmt/374", "x-fmt/375", "x-fmt/378", "fmt/427", "fmt/428", "fmt/429", "fmt/430", "fmt/1925", "fmt/1926", "fmt/1927", "fmt/1928", "fmt/1929", "fmt/1930", "fmt/1931", "fmt/1932", "fmt/1933", "fmt/1934", "x-fmt/30", "x-fmt/31", "x-fmt/36", "x-fmt/76"]
  wikidata: []
  loc: []
  dexvert: ["cdr", "corelDrawPattern", "corelThumbnails"]
opened_by: "open tool"
status: researched
needs: []
---

# CorelDRAW

Drawings from CorelDRAW, a program by Corel for drawing with lines and shapes. The layout changed several times since the first version of 1989.

## How to recognise it

- .cdr: Normal CorelDRAW file
- .cdt: Template
- .cdrt: Template of version 14 and later. It is a ZIP file, and the first entry, `mimetype`, says `application/x-vnd.corel.draw.template+zip` (versions 14 to 16) or `application/x-vnd.corel.zcf.draw.template+zip` (17 to 21), by TrID
- .cdx: Compressed file
- .cmx: [Corel Presentation Exchange Format](../c/cmx.md)
- .ccx: Compressed .cmx; see [CCX (Corel)](../c/ccx-corel.md)
- .cpx: Corel Presentation Exchange Compressed Format (?)
- .csl: Corel Symbol Library

| Format / Version | Ext. | RIFF type | PRONOM | Filter ID | Remarks |
|---|---|---|---|---|---|
| Drawing 1.0 | .cdr | n/a | [fmt/467](https://pronom.nationalarchives.gov.uk/fmt/467) |  |  |
| Drawing 2.0 | n/a | [fmt/466](https://pronom.nationalarchives.gov.uk/fmt/466) |  |  |  |
| Drawing 3.0 | `CDR` | [x-fmt/379](https://pronom.nationalarchives.gov.uk/x-fmt/379) |  |  |  |
| Drawing 4.0 | `CDR4` | [fmt/465](https://pronom.nationalarchives.gov.uk/fmt/465) |  |  |  |
| Drawing 5.0 | `CDR5` | [fmt/464](https://pronom.nationalarchives.gov.uk/fmt/464) |  |  |  |
| Drawing 6.0 | `CDR6` | [x-fmt/29](https://pronom.nationalarchives.gov.uk/x-fmt/29) |  |  |  |
| Drawing 7.0 | `CDR7` | [x-fmt/291](https://pronom.nationalarchives.gov.uk/x-fmt/291) |  |  |  |
| Drawing 8.0 | `CDR8` | [x-fmt/292](https://pronom.nationalarchives.gov.uk/x-fmt/292) |  |  |  |
| Drawing 8.0 Bidi | `cdr8` | [fmt/1924](https://pronom.nationalarchives.gov.uk/fmt/1924) |  |  |  |
| Drawing 9.0 | `CDR9` | [x-fmt/374](https://pronom.nationalarchives.gov.uk/x-fmt/374) |  |  |  |
| Drawing 10.0 | `CDRA` | [x-fmt/375](https://pronom.nationalarchives.gov.uk/x-fmt/375) |  |  |  |
| Drawing 11.0 | `CDRB` | [x-fmt/378](https://pronom.nationalarchives.gov.uk/x-fmt/378) |  |  |  |
| Drawing 12.0 | `CDRC` | [fmt/427](https://pronom.nationalarchives.gov.uk/fmt/427) |  |  |  |
| Drawing 12.5 | `DESC` |  |  | Only template |  |
| Drawing X3 | `CDRD` | [fmt/428](https://pronom.nationalarchives.gov.uk/fmt/428) |  |  |  |
| Drawing X4 | `CDRE` | [fmt/429](https://pronom.nationalarchives.gov.uk/fmt/429) |  |  |  |
| Drawing X5 | `CDRF` | [fmt/430](https://pronom.nationalarchives.gov.uk/fmt/430) |  |  |  |
| Drawing X6 | .dat | `CDRG` | [fmt/1925](https://pronom.nationalarchives.gov.uk/fmt/1925) |  | In [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) CDR Container, content/root.dat |
| Drawing X7 | `CDRH` | [fmt/1926](https://pronom.nationalarchives.gov.uk/fmt/1926) |  |  |  |
| Drawing X8 | `CDRJ` | [fmt/1927](https://pronom.nationalarchives.gov.uk/fmt/1927) |  |  |  |
| Drawing 2017 | `CDRK` | [fmt/1928](https://pronom.nationalarchives.gov.uk/fmt/1928) |  |  |  |
| Drawing 2018 | `CDRL` | [fmt/1929](https://pronom.nationalarchives.gov.uk/fmt/1929) |  |  |  |
| Drawing 2019 | `CDRM` | [fmt/1930](https://pronom.nationalarchives.gov.uk/fmt/1930) |  |  |  |
| Drawing 2020 | `CDRN` | [fmt/1931](https://pronom.nationalarchives.gov.uk/fmt/1931) |  |  |  |
| Drawing 2021 | `CDRO` | [fmt/1932](https://pronom.nationalarchives.gov.uk/fmt/1932) |  |  |  |
| Drawing 2022 | `CDRP` | [fmt/1933](https://pronom.nationalarchives.gov.uk/fmt/1933) |  |  |  |
| Drawing 2023 | `CDRQ` | [fmt/1934](https://pronom.nationalarchives.gov.uk/fmt/1934) |  |  |  |
| Template | .cdt .cdrt |  | [x-fmt/30](https://pronom.nationalarchives.gov.uk/x-fmt/30) |  | Often same RIFF type as Drawing, but RIFF type CDST is used for version 4.4 and created by newer software start with RIFF type CDT and use cdrt extension |
| Compressed Drawing | .cdx |  | [x-fmt/31](https://pronom.nationalarchives.gov.uk/x-fmt/31) | CorelID=0x704 |  |
| Presentation Exchange 5.0 | .cmx | `CMX1` | [x-fmt/34](https://pronom.nationalarchives.gov.uk/x-fmt/34) | CorelID=0x702 | See main article: [CMX](../c/cmx.md) |
| Presentation Exchange 6+ | [x-fmt/35](https://pronom.nationalarchives.gov.uk/x-fmt/35) | CorelID=0x701 |  |  |  |
| CMX Compressed | .cpx |  | [x-fmt/36](https://pronom.nationalarchives.gov.uk/x-fmt/36) | CorelID=0x705 |  |
| CCX Clipart | .ccx | `CDRX` |  |  | See main article: [CCX (Corel)](../c/ccx-corel.md) |
| Pattern | .pat |  | [x-fmt/76](https://pronom.nationalarchives.gov.uk/x-fmt/76) |  | Same as .cdr format? |
| Symbol Library | .csl | `CSL?` |  |  | Same as .cdr format? Start with RIFF type CSL. Numeric version after vrsn tag does not match version digit at offset 11. |

Names other tools give it: `CorelDraw Document`, `CorelDraw Drawing`, `Corel Draw drawing`, `CorelDRAW for OS/2 drawing`, `CorelDraw compressed format`, `Format: CorelDraw graphics`, `application/vnd.corel-draw`, `deark: cdr_wl (CorelDRAW (WL format))`, `Corel Draw bitmap :cdr:`, `CorelDRAW Pattern`, `RIFF Datei: unbekannter Typ 'cdr6'`, `Generic RIFF file cdr6`, `Generic RIFF file CDR4`, `deark: riff (CorelDRAW (RIFF-based))`, `Corel Draw bitmap :cpat:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 and 2 | January 1989, September 1991 | Files start with `WL` | [Wikipedia](https://en.wikipedia.org/wiki/CorelDRAW), [fmt/467](https://pronom.nationalarchives.gov.uk/fmt/467), [fmt/466](https://pronom.nationalarchives.gov.uk/fmt/466) |
| 3 to X3 | from May 1992 | A RIFF file with `CDR` and a letter or number for the version at 8 | [Wikipedia](https://en.wikipedia.org/wiki/CorelDRAW), [x-fmt/379](https://pronom.nationalarchives.gov.uk/x-fmt/379) and others |
| X4 and X5 | from January 2008 | A ZIP file with the RIFF file inside | [Wikipedia](https://en.wikipedia.org/wiki/CorelDRAW), [fmt/429](https://pronom.nationalarchives.gov.uk/fmt/429), [fmt/430](https://pronom.nationalarchives.gov.uk/fmt/430) |
| X6 and later | not found | A ZIP file; the drawing is in `content/root.dat` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CorelDRAW), [fmt/1925](https://pronom.nationalarchives.gov.uk/fmt/1925) |

The table above has all versions with their PRONOM numbers.

## What opens it

| Program | What it does |
|---|---|
| vibeExtract (AI-written decoder in dexvert) | decodes the picture |
| libcdr | decodes the picture: C++; its parser has separate paths for version 1 and 2 files up to version 15 and later |
| scribus | separate converter |
| deark | stored pictures only |
| XnView | preview only |
| canvas5 (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [libcdr](https://wiki.documentfoundation.org/DLP/Libraries/libcdr)
- [LibreOffice](https://www.libreoffice.org/)
- [unoconv](https://github.com/unoconv/unoconv)
- [coreldraw_cdr.ksy KaiTai structure](https://github.com/kaitai-io/coreldraw_cdr.ksy/blob/master/bin/cdr-unpk)
- [Converts .CDR to .SVG](https://github.com/Xelitan/cdr2svg---converts-Corel-Draw-.CDR-to-.SVG)

## Documentation

- [libcdr](https://github.com/LibreOffice/libcdr), whose source is the best open description

### More links

- [CorelDRAW](https://en.wikipedia.org/wiki/CorelDRAW)
- [History of Corel](https://www.corel.com/content/pdf/corporate/History_of_Corel.pdf)
- [sK1 program attempts to reverse-engineer CorelDRAW format](https://sk1project.net/modules.php?name=Products&product=sk1)
- [Corel DRAW X6 file format subdued by libcdr](http://libregraphicsworld.org/blog/entry/corel-draw-x6-file-format-subdued-by-libcdr)

## Samples

- <http://cd.textfiles.com/monstmedia/CLIPART/> → *.CDR
- <http://cd.textfiles.com/1stcanadian/graphics/cor2help/>
- <http://cd.textfiles.com/somuch/smsharew/CLIPART/1992CALS.ZIP>
- <http://cd.textfiles.com/ccbwindows93/CORELDRA/>
- [dexvert samples: cdr](https://sembiance.com/fileFormatSamples/image/cdr/)
- [dexvert samples: corelDrawPattern](https://sembiance.com/fileFormatSamples/image/corelDrawPattern/)
- [dexvert samples: corelThumbnails](https://sembiance.com/fileFormatSamples/image/corelThumbnails/)

## Original software

- [CorelDRAW 2.5 for OS/2](https://archive.org/details/coreldraw2.5foros2-cdrom) (1991)
- [CorelDRAW 4](https://archive.org/details/corel-corel-draw-4-4.0-1994-02-english-cd) (1994), for Windows
- [CorelDRAW 5](https://archive.org/details/CorelDraw5) (1994), for Windows
- [CorelDRAW 1.x](https://winworldpc.com/product/corel-draw) (1989) for Windows 2, at WinWorld

## Related formats

- [CCX (Corel)](../c/ccx-corel.md)
- [CMX](../c/cmx.md)
- [CorelChart](../c/corelchart.md)
- [CorelMOSAIC library](../c/corelmosaic-library.md)
- [Corel palette](../c/corel-palette.md) and [Corel XML palette](../c/corel-xml-palette.md)
- [CorelMOVE](https://fileformats.archiveteam.org/wiki/CorelMOVE)
- [Corel R.A.V.E.](https://fileformats.archiveteam.org/wiki/Corel_R.A.V.E.)
- [SHW (Corel)](https://fileformats.archiveteam.org/wiki/SHW_(Corel))
- [WFN (font format)](https://fileformats.archiveteam.org/wiki/WFN_(font_format))

## Technical specification

What the ArchiveTeam wiki says:

### Format description

Early CorelDraw files are of an undocumented proprietary format where the first two bytes spell `WL` in [ASCII](https://fileformats.archiveteam.org/wiki/ASCII). Later formats were based on [RIFF](https://fileformats.archiveteam.org/wiki/RIFF), with `RIFF` as the first four bytes and a version identifier in bytes 9 to 15. Til version 15 at offset 12 four character identifier vrsn occur, followed by the 32-bit integer 2 for chunk size and a 2 byte chunk content. The value of the content is calculated by sum of major version number multiplied by 100 and minor version number.
From version 16 at offset 12 four character identifier fver occur, followed by the 32-bit integer 16 for chunk size and a 16 bytes chunk content. The byte before the last byte of this chunk contains the major version number and the byte before contains the minor version number. The inner details (the data chunk of the RIFF version) remain proprietary.

Compressed formats, .CPX & .CDX are open/import only filters in versions of CorelDraw from version 6 on. Support for CDX was dropped after X6. Released as compressed formats on the Corel ArtShow CD's during the 1990's (source: <ftp://ftp.corel.com/pub/Other_Graphics_Apps/ArtShow/4550.txt>). 

- ArtShow 91 (File formats supported: CDR, PCX, DIB, MID)
- [ArtShow 3](https://archive.org/details/corel-art-show-3-1992) (File formats supported: BMP, CDR, PCX, PCD)
- [ArtShow 4](https://archive.org/details/corel-art-show-4-1993) (File formats supported: BMP, CD_, PCX, PCD) .CD_ files use [SZDD](https://fileformats.archiveteam.org/wiki/MS-DOS_installation_compression) compression.
- [ArtShow 5](https://archive.org/details/corel-art-show-5-1994) (File formats supported: CDX) Header begins with "`CDRCOMP1`"
- [ArtShow 6](https://archive.org/details/corel-art-show-6-1995) & 7 (File formats supported: CPX) Header begins with "`CDRCOMP2`"

## Open questions and notes

- Corel has not published the format, by [Wikipedia](https://en.wikipedia.org/wiki/CorelDRAW).
- Pattern files (`.pat`) are CorelDRAW files too. For those only the preview was found to open.
- Needlework programs have other `.pat` files, among them [PCStitch](../p/pcstitch-pattern.md), [DesignaKnit](../d/designaknit-stitch-pattern.md), [Jane Greenoff's program](../j/jane-greenoff-cross-stitch.md), [Innova quilting machines](../i/innova-autopilot-pat.md) and [Saurer SHC](../s/saurer-shc-embroidery.md).
- A "CorelDRAW metafile" with the ending `.cmf` is named by [FileExtensions.org](https://www.file-extensions.org/file-types/graphic) only (not checked: the site refuses automated readers). It may be a slip for `.cmx`.

## Sources

- Date: [Wikipedia: CorelDRAW](https://en.wikipedia.org/wiki/CorelDRAW) (16 January 1989)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CorelDRAW), CC0
- [dexvert: `src/format/image/corelThumbnails.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corelThumbnails.js)
- [dexvert: `src/format/image/cdr.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cdr.js)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 33
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 99
- [dexvert: `src/format/image/corelDrawPattern.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corelDrawPattern.js)
- [libcdr](https://github.com/LibreOffice/libcdr)
- [TrID: CorelDRAW drawing template (zipped v14-v16)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cdrt-v14-zip.trid.xml)
- [TrID: CorelDRAW drawing template (zipped v17-v21)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cdrt-v17-zip.trid.xml)
