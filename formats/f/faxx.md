---
id: faxx
name: "FAXX"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["faxx"]
mime_types: []
platforms: ["Amiga"]
developers: ["Atlantis Design Group"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "FAXX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["faxx"]
opened_by: "open tool"
status: researched
needs: []
---

# FAXX

FAXX (Facsimile image FORM), or IFF-FAXX, is an [IFF](https://fileformats.archiveteam.org/wiki/IFF)-based format designed for storing fax images.

## How to recognise it

Single-image FAXX files begin with `'F' 'O' 'R' 'M' ?? ?? ?? ?? 'F' 'A' 'X' 'X'`.

Multi-image files are supposed to use IFF's "`LIST`" container format.

Names other tools give it: `MultiFax FAX`, `IFF data, FAXX`, `IFF Facsimile image`.

## Versions and variants

Revision 1.0, sent in on 13 November 1991 by Christopher E. Darsch of Atlantis Design Group. No later one was found.

## What opens it

| Program | What it does |
|---|---|
| abydos | decodes the picture |
| [FAXX-dt](http://aminet.net/package/util/dtype/FAXX-dt) (Amiga) | datatype: lets Amiga programs read it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FAXX IFF Facsimile Image](http://wiki.amigaos.net/wiki/FAXX_IFF_Facsimile_Image), from the AmigaOS Documentation Wiki
- [Format info text file](http://lclevy.free.fr/amiga/FAXX.TXT)

## Samples

- [FAXX-dt.lha](http://aminet.net/package/util/dtype/FAXX-dt) → SampleGfx/*.faxx
- [dexvert samples: faxx](https://sembiance.com/fileFormatSamples/image/faxx/)

## Original software

- [GPFax 2.3](https://archive.org/details/GPFax_v2.3_1992_GP_Software): 1992, GP Software, disk image

The format comes from Atlantis Design Group; no program of that company was found. GP Software, the maker of GPFax, defined the extra header `GPHD` for FAXX files. That this version writes them is therefore likely, but not proven.

## Related formats

- [TIFF-FX](../t/tiff-fx.md): another way to store faxes

## Technical specification

Big-endian IFF. The chunk `FXHD` gives the size and the compression: none, or the fax codings MH, MR or MMR. `PAGE` has the picture exactly as a fax machine sends it, with the marks for end of line and end of page. `FLOG` can hold a log.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FAXX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FAXX), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- Date: [AmigaOS wiki: FAXX](http://wiki.amigaos.net/wiki/FAXX_IFF_Facsimile_Image)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Facsimile image)
- Header `GPHD` by GP Software: [AmigaOS wiki](https://wiki.amigaos.net/wiki/FAXX_IFF_Facsimile_Image)
