---
id: klick-n-view-business-cards
name: "Klick-N-View Business Cards document"
also_known_as: ["KVB"]
kinds: ["vector"]
extensions: ["kvb"]
mime_types: []
platforms: ["Windows"]
developers: ["MSR Enterprises"]
first_released: "<=1996"
date_basis: "sourced limit: a magazine of July 1996 names the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Klick-N-View Business Cards document

Business cards designed with Klick-N-View Business Cards for Windows.

## How to recognise it

A Microsoft compound file, so it starts with `D0 CF 11 E0 A1 B1 1A E1`. In it is a stream named `Contents` with the word `CDrawText`. Many other programs use the same name for the stream, so only the word helps.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Klick-N-View Business Cards (Windows) | the program itself |

The program was not run for this page.

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kvb-knvbc.trid.xml), made from 28 files

## Samples

None recorded yet.

## Original software

- [Klick-N-View Business Cards](https://archive.org/details/tucows_373673_Klick-N-View_Business_Cards) (2004) for Windows. The package was not unpacked for this page.
- [Maker's page](https://web.archive.org/web/20041204045202/http://www.knvsys.com:80/index.html) of December 2004, which names version 4.01

## Related formats

None known.

## Technical specification

The name `CDrawText` looks like the name of a class in a program written with Microsoft's MFC library. Such programs often write their objects one after the other, each kind with its name before the first one. If that is so here, the parts of a card can be told by these names.

## Open questions and notes

- List the names of all classes in a file

## Sources

- Date: [PC Computing, July 1996](https://archive.org/details/pc-computing-magazine-v9i7), which names it as a program for Windows 95
- [Klick-N-View Business Cards](https://archive.org/details/tucows_373673_Klick-N-View_Business_Cards)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kvb-knvbc.trid.xml)
