---
id: presentation-manager-metafile
name: "Presentation Manager Metafile"
also_known_as: []
kinds: ["vector"]
extensions: ["met"]
mime_types: []
platforms: ["OS/2"]
developers: ["IBM, Microsoft"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "Presentation Manager Metafile"
  pronom: ["x-fmt/67"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Presentation Manager Metafile

A Presentation Manager Metafile (MET) is a file format used by OS/2 to hold a sequence of graphics function calls and data, which defines graphics used by the system in a vector-graphics manner.

## How to recognise it

The bytes `D3 A8 A8` are at offset 2 (TrID, from 27 files).

## Versions and variants

No versions are recorded.

## What opens it

| Program | What it does |
|---|---|
| LibreOffice | decodes the picture |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

### More links

- [PC Magazine article on OS/2 graphics](https://books.google.com/books?id=LVCsAZClkfUC&pg=PT460&lpg=PT460&dq=Presentation+Manager+Metafile&source=bl&ots=SCbAZHANjj&sig=5case5j3WC8a8Qj-HI_gMefU1p4&hl=en&sa=X&ei=PXCgVKmDEoWcNtTkgpAP&ved=0CDsQ6AEwBg#v=onepage&q=Presentation%20Manager%20Metafile&f=false)
- [InfoWorld article mentioning OS/2 metafiles](https://books.google.com/books?id=1DsEAAAAMBAJ&pg=PT69&lpg=PT69&dq=Presentation+Manager+Metafile&source=bl&ots=yHjPGfQqMa&sig=S_1W7uggVr7DkQtAGpoZZdENTKI&hl=en&sa=X&ei=uH2gVOjuG4eYNrGBhAg&ved=0CB8Q6AEwATgK#v=onepage&q=Presentation%20Manager%20Metafile&f=false)
- [Presentation Manager Programming Reference, Appendix G](https://netghost.narod.ru/gff/vendspec/presmeta/pm.txt): the layout
- [PM.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPRESMETA%2FPM.TXT): IBM's description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [WMF](../w/windows-metafile.md): the Windows format for the same purpose

## Technical specification

A sequence of records, high byte first. Each has a two-byte length, a three-byte type that starts with `D3`, a flag byte and a sequence number. They hold document details, colour tables and the drawing commands.

What the ArchiveTeam wiki says:

### Format description

- [Presentation Manager Programming Reference](http://netghost.narod.ru/gff/vendspec/presmeta/pm.txt) (see Appendix G for MET file description)
- [Manual describing MET format](http://afpcinc.org/wp-content/uploads/2014/04/modcal.pdf)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Presentation_Manager>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Presentation_Manager_Metafile), CC0
- <https://netghost.narod.ru/gff/vendspec/presmeta/pm.txt>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (OS/2 Metafile)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
