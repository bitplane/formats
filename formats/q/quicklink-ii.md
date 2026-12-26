---
id: quicklink-ii
name: "QuickLink II"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["qfx"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Smith Micro Software"]
first_released: "~1991"
date_basis: "estimate, with a sourced limit of <=1994"
registry_ids:
  just_solve: "QuickLink II"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["quickLinkII"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# QuickLink II

Fax pages from QuickLink II, a program for modems and faxes by Smith Micro Software.

## How to recognise it

Older files begin with the text `QLIIFAX`. Newer ones are [TIFF](../t/tiff.md) files with such a name at offset 8. The sources give it differently: `QL2FAXW` in the ArchiveTeam wiki and `QLIIFAX` in TrID's definitions. The extension is `.qfx`, and TrID also has `.rec`.

Names other tools give it: `QuickLink II Fax bitmap`.

## Versions and variants

| Kind | Begins with | Source |
|---|---|---|
| older | `QLIIFAX` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QuickLink_II) |
| newer | a TIFF header | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QuickLink_II) |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes all pages of the older kind |
| BGFAX (DOS) | receives faxes and can store them in this format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found on the file.

- [QuickLink II Fax user's guide](https://archive.org/details/quicklinkiifaxwi00smit), 1994, on archive.org
- [Article on QuickLink MessageCenter](https://books.google.com/books?id=zzURbSGI6q4C&pg=PA164), PC Magazine, 1995
- [Wikipedia: Smith Micro Software](https://en.wikipedia.org/wiki/Smith_Micro_Software)

## Samples

- [dexvert samples: quickLinkII](https://sembiance.com/fileFormatSamples/image/quickLinkII/)

## Original software

- [QuickLink II Fax](https://archive.org/details/smith-micro-software-quicklink-ii-fax), 1993, on archive.org
- [QuickLink II Fax for Windows and DOS](https://archive.org/details/QuickLinkIIFaxWindowsDOSClass1Class21995), 1995, on archive.org
- [BGFAX 1.10, revision B](https://archive.org/details/FAX110B_ZIP) (January 1994) for DOS, by another maker. Its [settings file](https://archive.org/download/FAX110B_ZIP/FAX110B.ZIP/BGFAX.CNF) offers "Quick Link II format" as one of two types of fax. The programs in the package were not run

## Related formats

- [QuickLink II fax cover](../q/quicklink-ii-fax-cover.md): cover pages from the same program
- [CCITT Group 3](../c/ccitt-group-3.md): how the pages are packed

## Technical specification

From wuimg's source, for the older kind. Numbers are little-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 8 | `QLIIFAX` and a space |
| 8 | 2 | number of pages, up to 375 |
| 10 | 2 | rows on the last page |
| 12 | 2 | rows on the other pages |
| 16, 18 | 2 each | scale across and down |
| 32 | 4 each | where each page begins, and where the last one ends |

The pages are packed as in a fax (Group 3, one-dimensional), with the lowest bit first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://archive.org/details/quicklinkiifaxwi00smit>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QuickLink_II), CC0
- [wuimg: `src/lib/fax.c` line 406](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/fax.c#L406)
- [Settings file of BGFAX](https://archive.org/download/FAX110B_ZIP/FAX110B.ZIP/BGFAX.CNF)
