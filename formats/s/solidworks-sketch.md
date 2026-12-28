---
id: solidworks-sketch
name: "SolidWorks sketch"
also_known_as: []
kinds: ["vector"]
extensions: ["ske"]
mime_types: []
platforms: ["Windows"]
developers: ["SolidWorks"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["solidWorksSketch"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering", "documentation"]
---

# SolidWorks sketch

TrID lists this as a sketch file of SolidWorks, a Windows program for designing parts and machines. dexvert lists it among the formats it cannot open.

## How to recognise it

From byte 1: `04 00 00 FF FF 01 00 08 00`, then the text `sgSketch`. `sgLineHandle` is at 103. From TrID.

## Versions and variants

Not known.

## What opens it

No open reader for the full picture was found.

## Documentation

None found.

## Samples

- [DiscMaster search](https://discmaster.textfiles.com/search?format=solidWorksSketch), from dexvert's list; not checked

## Original software

- [SolidWorks 96](https://archive.org/details/solid-works-96-96-189) (July 1996) for Windows 95 and NT, [SolidWorks 2000 SP7](https://archive.org/details/solid-works), [2001](https://archive.org/details/solidworks2001) and [2004](https://archive.org/details/solidworks2004), archive.org

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

- Searched: TrID, dexvert's list of unsupported formats, PRONOM, FileInfo and the web.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (SolidWorks Sketch)
- <https://archive.org/details/solid-works>
- [dexvert: `UNSUPPORTED.md`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
- [SolidWorks 96](https://archive.org/details/solid-works-96-96-189)
- [SolidWorks 2001](https://archive.org/details/solidworks2001)
- [SolidWorks 2004](https://archive.org/details/solidworks2004)
