---
id: cgm
name: "CGM"
also_known_as: ["Computer Graphics Metafile", "ISO 8632", "WebCGM"]
kinds: ["raster", "vector"]
extensions: ["cgm"]
mime_types: ["image/cgm"]
platforms: []
developers: ["ANSI", "ISO"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "CGM"
  pronom: ["x-fmt/142", "fmt/303", "fmt/304", "fmt/301", "fmt/305", "fmt/302", "fmt/306"]
  wikidata: ["Q1122267"]
  loc: ["fdd000521"]
  dexvert: ["cgm"]
opened_by: "open tool"
status: researched
needs: []
---

# CGM

CGM (Computer Graphics Metafile) is a format for storing graphics in multiple manners suited for different devices, including vector, raster, and character-based graphics, but it is primarily used for vector graphics. It is standardized as ISO/IEC 8632, and is used in some specialized fields such as engineering and aviation.

## How to recognise it

The kind written as plain text starts with `BEGMF`, in capitals or small letters. In the binary kind the first two bytes, with the lowest five bits left out, are `00 20`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | 1986 (ANSI), 1987 (ISO) | Lines, areas, text and plain pictures | [Wikipedia](https://en.wikipedia.org/wiki/Computer_Graphics_Metafile), [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/cgm/egff.htm), [text](https://pronom.nationalarchives.gov.uk/x-fmt/142), [binary](https://pronom.nationalarchives.gov.uk/fmt/303) |
| 2 | <=1992 | Closed figures | as above, [binary](https://pronom.nationalarchives.gov.uk/fmt/304) |
| 3 | <=1992 | Curves, packed pictures in tiles | as above, [text](https://pronom.nationalarchives.gov.uk/fmt/301), [binary](https://pronom.nationalarchives.gov.uk/fmt/305) |
| 4 | not found | Not described in the sources read | [text](https://pronom.nationalarchives.gov.uk/fmt/302), [binary](https://pronom.nationalarchives.gov.uk/fmt/306) |
| ISO/IEC 8632:1999 | 1999 | Second edition of the standard | [Wikipedia](https://en.wikipedia.org/wiki/Computer_Graphics_Metafile) |
| WebCGM | 17 December 2001 | A reduced form for web pages; 2.0 in January 2007, 2.1 on 1 March 2010 | as above, [W3C](https://www.w3.org/TR/webcgm21/) |
| NCAR CGM | not found | The binary form cut into records of equal length, for the program NCAR Graphics | [`internals.h`](https://github.com/NCAR/ncl/blob/8f9e9476281cc6f6d9d12eaa78729c7003ca24b7/ncarview/src/lib/libcgm/internals.h) |

## What opens it

| Program | What it does |
|---|---|
| LibreOffice CGM import filter | decodes the picture |
| Scribus | decodes the picture |
| [NCAR Graphics](https://github.com/NCAR/ncl) | makes and shows NCAR CGM. Its tools `ncgm2cgm` and `cgm2ncgm` change it to plain CGM and back |
| XnView | needs a closed or Windows-only part |
| viewCompanion (run by dexvert, win7) | another old program |
| canvas5 (run by dexvert, win7) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| irfanView (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [UniConvertor (current)](https://sk1project.net/uc2/)
- [LibreOffice](https://www.libreoffice.org/)

## Documentation

- ISO/IEC 8632:1999 is in four parts; ISO gives them away for free, see the links below
- [WebCGM 2.1](https://www.w3.org/TR/webcgm21/), W3C Recommendation
- [CGM File Format Summary](https://www.fileformat.info/format/cgm/egff.htm), from the Encyclopedia of Graphics File Formats
### More links
- [Wikipedia article](https://en.wikipedia.org/wiki/Computer_Graphics_Metafile)
- [Some discussion about what CGM is](http://www.textfiles.com/programming/FORMATS/cgm.txt)
- [ISO/IEC 8632-1:1999](https://standards.iso.org/ittf/PubliclyAvailableStandards/c032378_ISO_IEC_8632-1_1999(E).zip) (the site refuses automated readers; not checked)
- [ISO/IEC 8632-3:1999](https://standards.iso.org/ittf/PubliclyAvailableStandards/c032380_ISO_IEC_8632-3_1999(E).zip) (the site refuses automated readers; not checked)
- [ISO/IEC 8632-4:1999](https://standards.iso.org/ittf/PubliclyAvailableStandards/c032381_ISO_IEC_8632-4_1999(E).zip) (the site refuses automated readers; not checked)

## Samples

- <http://cd.textfiles.com/libris/GRAPHICS/CLIP_ART/> → [2738A.ZIP](http://cd.textfiles.com/libris/GRAPHICS/CLIP_ART/2738A.ZIP), [2738B.ZIP](http://cd.textfiles.com/libris/GRAPHICS/CLIP_ART/2738B.ZIP)
- [CGM Samples](https://archive.org/download/word-perfect-clip-art-premium-mac-win-1994/WordPerfect_ClipArt_Premium_MacWin_1994.iso/)
- [dexvert samples: cgm](https://sembiance.com/fileFormatSamples/image/cgm/)
- [ALLPRIMS.CGM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FCGM%2FALLPRIMS.CGM), [CORVETTE.CGM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FCGM%2FCORVETTE.CGM) and [TECHDRAW.CGM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FCGM%2FTECHDRAW.CGM) on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

Many programs write CGM. No single original program was found.

## Related formats

- [SVG](../s/scalable-vector-graphics.md) and [DXF](../d/dxf-drawing-interchange-format.md): the formats that have mostly replaced it
- [GKS metafile](../g/gks-metafile.md): from the standard before it
- [Freelance metafile](../f/freelance-metafile.md): a CGM file with only some of the elements

## Technical specification

From the Encyclopedia of Graphics File Formats. A file is a list of commands that draw the picture, starting with "begin metafile". There are three ways to write the same commands: as short codes made of letters, in binary, and as readable text. A file can hold several pictures. Pictures made of dots are stored as cells, which can be packed with run lengths or fax codes. Programs may add commands of their own, and many read only part of the standard.

**Commands in the binary form:** each begins at an even offset with a 16-bit word, high byte first. The highest 4 bits are the class, the next 7 the number of the element, and the lowest 5 the length of its data in bytes. Length 31 means that the length is in a second word. Data of odd length is followed by one filling byte. This is how Scribus's reader, `importcgm.cpp`, takes them. It has nothing for data that comes in several parts, so the standard is needed for those.

**NCAR CGM:** the file is a chain of records of 1,440 bytes. Each starts with 4 bytes of its own, and the rest holds the plain binary CGM, which runs on from record to record. The first two bytes give the number of CGM bytes in the record, high byte first. In the third byte the highest four bits are the kind of record (3 for CGM), and then one bit each says that a new picture starts here, that the metafile starts here and that it ends here. The lowest bit and the fourth byte are not used. Records of the kinds 2, 4 and 8 are skipped. Taking away the 4 bytes and the filling gives a plain CGM.

## Open questions and notes

None recorded yet.

## Sources

- NCAR CGM: [`internals.h`](https://github.com/NCAR/ncl/blob/8f9e9476281cc6f6d9d12eaa78729c7003ca24b7/ncarview/src/lib/libcgm/internals.h) and [`cgm_tools.c`](https://github.com/NCAR/ncl/blob/8f9e9476281cc6f6d9d12eaa78729c7003ca24b7/ncarview/src/lib/libcgm/cgm_tools.c) in the source of NCAR Graphics, and the [manual page of `cgm`](https://manpages.ubuntu.com/manpages/focal/man1/cgm.1NCARG.html)
- Date: <http://fileformats.archiveteam.org/wiki/CGM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CGM), CC0
- <https://raw.githubusercontent.com/LibreOffice/core/3a7f6466a5e0a78109ae5b55555a121eb7477c9f/filter/source/config/fragments/filters/CGM___Computer_Graphics_Metafile.xcu>
- <https://raw.githubusercontent.com/scribusproject/scribus/5aa8e710903e396cca7e3d6bd8326fe35d36c850/scribus/plugins/import/cgm/importcgm.cpp>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 80
- [dexvert: `src/format/image/cgm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cgm.js)
