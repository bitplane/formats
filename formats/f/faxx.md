---
id: faxx
name: "FAXX"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["faxx"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "FAXX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["faxx"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# FAXX

FAXX (Facsimile image FORM), or IFF-FAXX, is an [IFF](https://fileformats.archiveteam.org/wiki/IFF)-based format designed for storing fax images.

## How to recognise it

Single-image FAXX files begin with `'F' 'O' 'R' 'M' ?? ?? ?? ?? 'F' 'A' 'X' 'X'`.

Multi-image files are supposed to use IFF's "`LIST`" container format.

Names other tools give it: `MultiFax FAX`, `IFF data, FAXX`, `IFF Facsimile image`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FAXX IFF Facsimile Image](http://wiki.amigaos.net/wiki/FAXX_IFF_Facsimile_Image), from the AmigaOS Documentation Wiki
- [Format info text file](http://lclevy.free.fr/amiga/FAXX.TXT)

## Samples

- [FAXX-dt.lha](http://aminet.net/package/util/dtype/FAXX-dt) → SampleGfx/*.faxx
- [dexvert samples: faxx](https://sembiance.com/fileFormatSamples/image/faxx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FAXX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FAXX), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
