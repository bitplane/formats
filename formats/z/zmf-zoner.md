---
id: zmf-zoner
name: "ZMF (Zoner)"
also_known_as: []
kinds: ["vector"]
extensions: ["zmf"]
mime_types: []
platforms: []
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ZMF (Zoner)"
  pronom: ["fmt/1213"]
  wikidata: []
  loc: []
  dexvert: ["zonerCallistoMetafilePreview"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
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

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Zoner Callisto Metafile | 2 | [fmt/1213](https://pronom.nationalarchives.gov.uk/fmt/1213) |

## What opens it

| Program | What it does |
|---|---|
| libzmf (LibreOffice) | decodes the picture |
| Scribus (libzmf) | decodes the picture |
| XnView | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [LibreOffice](https://www.libreoffice.org/)
- [libzmf](https://wiki.documentfoundation.org/DLP/Libraries/libzmf) - zmf2svg, etc.
- [Re-lab / OLE Toy](https://github.com/renyxa/re-lab)
- [Zoner Draw demo](https://archive.org/details/tucows_219224_Zoner_Draw), from archive.org via Tucows

## Documentation

### More links

- [Archived copies of the Zoner Draw website](https://web.archive.org/web/*/<http://www.zoner.com/draw/)>, from archive.org
- [Zoner, Inc. website](https://www.zoner.com/)

## Samples

- [Files from LibreOffice/libzmf test set](https://gerrit.libreoffice.org/gitweb?p=libzmf-test.git;a=tree;f=testset/Draw/5;h=e8d12b02c347e2bed1cb60b9bed6a874337a51d8;hb=HEAD)
- [dexvert samples: zonerCallistoMetafilePreview](https://sembiance.com/fileFormatSamples/image/zonerCallistoMetafilePreview/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZMF_(Zoner)), CC0
- <https://raw.githubusercontent.com/LibreOffice/core/master/filter/source/config/fragments/filters/ZMFDocument.xcu>
- <https://raw.githubusercontent.com/scribusproject/scribus/master/scribus/plugins/import/zmf/importzmf.cpp>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 504
