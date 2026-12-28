---
id: solidworks-sketch
name: "SolidWorks sketch"
also_known_as: []
kinds: ["vector"]
extensions: ["ske"]
mime_types: []
platforms: ["Windows"]
developers: ["SolidWorks"]
first_released: "<=1996"
date_basis: "sourced limit: files of 19 April 1996 on the disc of [SolidWorks 96](https://archive.org/details/solid-works-96-96-189)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["solidWorksSketch"]
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "reverse engineering", "documentation"]
---

# SolidWorks sketch

TrID lists this as a sketch file of SolidWorks, a Windows program for designing parts and machines. dexvert lists it among the formats it cannot open.

## How to recognise it

From byte 1: `04 00 00 FF FF 01 00 08 00`, then the text `sgSketch`. `sgLineHandle` is at 103. From TrID.

## Versions and variants

Not known.

## What opens it

| Program | What it does |
|---|---|
| SolidWorks (closed) | uses the sketches for the shapes of its hole wizard. Started with `/d`, it has a menu that opens and saves them, by a [forum post of 2001](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/s/ske/PRONOM_README.txt) |

No open reader was found.

## Documentation

None found.

## Samples

- [`WZSIMPLE.SKE`](https://archive.org/download/solid-works-96-96-189/SolidWorks%2096%2096-189.iso/DATA/WZSIMPLE.SKE) (1,618 bytes) and [`WZSCBORE.SKE`](https://archive.org/download/solid-works-96-96-189/SolidWorks%2096%2096-189.iso/DATA/WZSCBORE.SKE) (2,660 bytes), two of the four on the disc of [SolidWorks 96](https://archive.org/details/solid-works-96-96-189)
- [`F170443_Wzsimple.ske`](https://github.com/glepore70/pronom-research/blob/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/s/ske/F170443_Wzsimple.ske) (2,994 bytes), one of 38 [from later versions](https://github.com/glepore70/pronom-research/tree/2217b83abef3a2eb9b0b39f0b8b4b5ec798d3fc0/sample_files/s/ske), collected by G. Lepore
- [DiscMaster search](https://discmaster.textfiles.com/search?format=solidWorksSketch), from dexvert's list; not checked

## Original software

- [SolidWorks 96](https://archive.org/details/solid-works-96-96-189) (July 1996) for Windows 95 and NT, [SolidWorks 2000 SP7](https://archive.org/details/solid-works), [2001](https://archive.org/details/solidworks2001) and [2004](https://archive.org/details/solidworks2004), archive.org

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

- Searched: TrID, dexvert's list of unsupported formats, PRONOM, FileInfo and the web.

## Sources

- Date: [SolidWorks 96](https://archive.org/details/solid-works-96-96-189): list of files
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (SolidWorks Sketch)
- <https://archive.org/details/solid-works>
- [dexvert: `UNSUPPORTED.md`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
- [SolidWorks 96](https://archive.org/details/solid-works-96-96-189)
- [SolidWorks 2001](https://archive.org/details/solidworks2001)
- [SolidWorks 2004](https://archive.org/details/solidworks2004)
