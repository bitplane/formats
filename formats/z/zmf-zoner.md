---
id: zmf-zoner
name: "ZMF (Zoner)"
also_known_as: []
kinds: ["vector"]
extensions: ["zmf"]
mime_types: []
platforms: ["Windows"]
developers: ["Zoner Software"]
first_released: "1993"
date_basis: "sourced: first version of the program"
registry_ids:
  just_solve: "ZMF (Zoner)"
  pronom: ["fmt/1213"]
  wikidata: []
  loc: []
  dexvert: ["zonerCallistoMetafilePreview"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# ZMF (Zoner)

ZMF (or Zoner Draw document, Zoner Callisto Metafile, etc.) is a family of vector graphics formats associated with Zoner Draw (formerly named Zoner Callisto), a line of graphics software by Zoner, Inc. ZMF probably stands for Zoner Metafile.

See also:
- [BMI (Zoner)](../b/bmi-zoner.md)
- [ZBR (Zoner Zebra)](../z/zbr-zoner-zebra.md)

## How to recognise it

Some ZMF files begin with `5c 00 00 00 dd 5a 01 d4 78 56`.

Or, a ZMF file can be a [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) container file that also contains a preview image in [BMP](../b/bmp.md) format.

Or, some older ZMF formats use a [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) container.

Names other tools give it: `Zoner Callisto Metafile (preview) :zmf:`.

## Versions and variants

| Program | Date | Container | Source |
|---|---|---|---|
| Zoner Callisto 2 | – | Microsoft Compound File | [PRONOM fmt/1213](https://pronom.nationalarchives.gov.uk/fmt/1213) |
| Callisto 3 / Zoner Draw 3 | 1998 | not known | [Czech Wikipedia](https://cs.wikipedia.org/wiki/Zoner_Callisto) |
| 4 | 2000 | not known | [Czech Wikipedia](https://cs.wikipedia.org/wiki/Zoner_Callisto) |
| 5 | 2004 | not known | [Czech Wikipedia](https://cs.wikipedia.org/wiki/Zoner_Callisto) |

The wiki knows two more kinds, one with a signature of its own and one in a ZIP file, but doesn't say which versions write them.

## What opens it

| Program | What it does |
|---|---|
| libzmf (LibreOffice) | reads files from versions 4 and 5; no writing |
| Scribus (libzmf) | decodes the picture |
| XnView | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [LibreOffice](https://www.libreoffice.org/)
- [Re-lab / OLE Toy](https://github.com/renyxa/re-lab)
- [Zoner Draw demo](https://archive.org/details/tucows_219224_Zoner_Draw), from archive.org via Tucows

## Documentation

No description by the maker was found.

- [libzmf](https://wiki.documentfoundation.org/DLP/Libraries/libzmf), a free library that reads the format
- [Zoner, Inc. website](https://www.zoner.com/)

## Samples

- [Files from LibreOffice/libzmf test set](https://gerrit.libreoffice.org/gitweb?p=libzmf-test.git;a=tree;f=testset/Draw/5;h=e8d12b02c347e2bed1cb60b9bed6a874337a51d8;hb=HEAD)
- [dexvert samples: zonerCallistoMetafilePreview](https://sembiance.com/fileFormatSamples/image/zonerCallistoMetafilePreview/)

## Original software

- [Zoner Callisto 5 Free](https://www.callisto.cz/), the last version; the page is in Czech and asks for an e-mail address
- [Zoner Draw demo](https://archive.org/details/tucows_219224_Zoner_Draw), on archive.org

## Related formats

- [ZBR](../z/zbr-zoner-zebra.md): the format of Zebra, by the same maker
- [BMI](../b/bmi-zoner.md): Zoner's bitmap format

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.zoner.com/en/about-us>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZMF_(Zoner)), CC0
- <https://raw.githubusercontent.com/LibreOffice/core/master/filter/source/config/fragments/filters/ZMFDocument.xcu>
- <https://raw.githubusercontent.com/scribusproject/scribus/master/scribus/plugins/import/zmf/importzmf.cpp>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 504
- <https://cs.wikipedia.org/wiki/Zoner_Callisto>
- <https://wiki.documentfoundation.org/DLP/Libraries/libzmf>
