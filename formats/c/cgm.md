---
id: cgm
name: "CGM"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["cgm"]
mime_types: ["image/cgm"]
platforms: []
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "CGM"
  pronom: ["fmt/306"]
  wikidata: ["Q1122267"]
  loc: ["fdd000521"]
  dexvert: ["cgm"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# CGM

CGM (Computer Graphics Metafile) is a format for storing graphics in multiple manners suited for different devices, including vector, raster, and character-based graphics, but it is primarily used for vector graphics. It is standardized as ISO/IEC 8632, and is used in some specialized fields such as engineering and aviation.

## How to recognise it

| Version | PRONOM |  |
|---|---|---|
| 1 | ASCII | [x-fmt/142](https://pronom.nationalarchives.gov.uk/x-fmt/142) |
| binary | [fmt/303](https://pronom.nationalarchives.gov.uk/fmt/303) |  |
| 2 | binary | [fmt/304](https://pronom.nationalarchives.gov.uk/fmt/304) |
| 3 | ASCII | [fmt/301](https://pronom.nationalarchives.gov.uk/fmt/301) |
| binary | [fmt/305](https://pronom.nationalarchives.gov.uk/fmt/305) |  |
| 4 | ASCII | [fmt/302](https://pronom.nationalarchives.gov.uk/fmt/302) |
| binary | [fmt/306](https://pronom.nationalarchives.gov.uk/fmt/306) |  |

Names other tools give it: `Computer Graphics Metafile`, `binary Computer Graphics Metafile`, `clear text Computer Graphics Metafile`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Computer Graphics Metafile (Binary) | 4 | [fmt/306](https://pronom.nationalarchives.gov.uk/fmt/306) |

## What opens it

| Program | What it does |
|---|---|
| LibreOffice CGM import filter | decodes the picture |
| Scribus | decodes the picture |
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

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [UniConvertor (archived)](https://web.archive.org/web/20161025233143/<https://sk1project.net/modules.php?name=Products&product=uniconvertor)>
- [UniConvertor (current)](https://sk1project.net/uc2/)
- [LibreOffice](https://www.libreoffice.org/)

## Documentation

- [ISO/IEC 8632-1:1999](https://standards.iso.org/ittf/PubliclyAvailableStandards/c032378_ISO_IEC_8632-1_1999(E).zip)
- [ISO/IEC 8632-1:1999/Cor 2:2007](https://standards.iso.org/ittf/PubliclyAvailableStandards/c032381_ISO_IEC_8632-4_1999(E).zip)
- [ISO/IEC 8632-3:1999](https://standards.iso.org/ittf/PubliclyAvailableStandards/c032380_ISO_IEC_8632-3_1999(E).zip)
- [ISO/IEC 8632-4:1999](https://standards.iso.org/ittf/PubliclyAvailableStandards/c032381_ISO_IEC_8632-4_1999(E).zip)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Computer_Graphics_Metafile)
- [CGM File Format Summary](https://www.fileformat.info/format/cgm/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Some discussion about what CGM is](http://www.textfiles.com/programming/FORMATS/cgm.txt)

## Samples

- <http://www.fileformat.info/format/cgm/sample/index.htm>
- <http://cd.textfiles.com/libris/GRAPHICS/CLIP_ART/> → [2738A.ZIP](http://cd.textfiles.com/libris/GRAPHICS/CLIP_ART/2738A.ZIP), [2738B.ZIP](http://cd.textfiles.com/libris/GRAPHICS/CLIP_ART/2738B.ZIP)
- [CGM Samples](https://archive.org/download/word-perfect-clip-art-premium-mac-win-1994/WordPerfect_ClipArt_Premium_MacWin_1994.iso/)
- [dexvert samples: cgm](https://sembiance.com/fileFormatSamples/image/cgm/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CGM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CGM), CC0
- <https://raw.githubusercontent.com/LibreOffice/core/master/filter/source/config/fragments/filters/CGM___Computer_Graphics_Metafile.xcu>
- <https://raw.githubusercontent.com/scribusproject/scribus/master/scribus/plugins/import/cgm/importcgm.cpp>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 80
- [dexvert: `src/format/image/cgm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cgm.js)
