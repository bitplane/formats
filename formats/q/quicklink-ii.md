---
id: quicklink-ii
name: "QuickLink II"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["qfx"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "estimate, with a sourced limit of <=1994"
registry_ids:
  just_solve: "QuickLink II"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["quickLinkII"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# QuickLink II

QuickLink software was early telecommunications software developed by Smith Micro. QuickLink II was a popular fax/data and voice communication software for DOS, Windows & Macintosh. Its native format was graphics format with the extension QFX, based on [TIFF](../t/tiff.md).

## How to recognise it

Names other tools give it: `QuickLink II Fax bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: all pages |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

### More links

- [Smith Micro Software](https://en.wikipedia.org/wiki/Smith_Micro_Software)
- [QuickLink II Windows & DOS software](https://archive.org/details/QuickLinkIIFaxWindowsDOSClass1Class21995)]
- [PC Mag 1995 article on QucikLink MessageCenter software](https://books.google.com/books?id=zzURbSGI6q4C&lpg=PA164&ots=m-zp02Lrtf&dq=%22QuickLink%22%20fax&pg=PA164#v=onepage&q=%22QuickLink%22%20fax&f=false)
- [QuickLink II Users guide (1994)](https://archive.org/details/quicklinkiifaxwi00smit)

## Samples

- [dexvert samples: quickLinkII](https://sembiance.com/fileFormatSamples/image/quickLinkII/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format Identification

QFX files are based on [TIFF](../t/tiff.md), early versions begin with "`51 4C 49 49 46 41 58`" or "QLIIFAX" in ASCII. Later versions are TIFF's with the ascii "QL2FAXW" at byte 8.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://archive.org/details/quicklinkiifaxwi00smit>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QuickLink_II), CC0
- [wuimg: `src/lib/fax.c` line 406](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/fax.c#L406)
