---
id: windraw
name: "WinDraw (John D. Keene)"
also_known_as: []
kinds: ["vector"]
extensions: ["wdr", "wdl"]
mime_types: []
platforms: ["Windows"]
developers: ["John D. Keene", "Addison Research"]
first_released: "1991"
date_basis: "estimate, with a sourced limit of <=1991"
registry_ids:
  just_solve: "WinDraw (John D. Keene)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# WinDraw (John D. Keene)

WinDraw is a vector graphics editor for Windows 3.x. It was developed by John D. Keene, and distributed by Addison Research.

It has a .wdr "drawing" format, and a .wdl "library" format.

## How to recognise it

TrID knows library files (`.wdl`) by the bytes `F1 43` at the start. No signature for drawings (`.wdr`) was found.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| WinDraw | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [WinDraw v1.0a demo, 1991-05-13 build](http://cd.textfiles.com/ccbwindows93/GRAPHICS/WINDRW.ZIP)
- [WinDraw v1.0a demo, 1991-06-02 build](http://cd.textfiles.com/cica/cica9404/WIN3/DEMO/WINDRAW.ZIP)
- [WinDraw v1.0a demo, 1992-01-10 build](http://cd.textfiles.com/ccbwindows93/GRAPHICS/WINDRAW.ZIP)

## Samples

None recorded yet.

## Original software

- [WinDraw 1.0a working model](https://archive.org/details/WNDRW10A) (1991), a demo for Windows 3

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Whether the demo can save drawings was not found.
- The date is a limit: the oldest demo known was built on 13 May 1991.
- The package of the working model has only the program, its help and a read-me file, and no drawings

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WinDraw_(John_D._Keene)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WinDraw_(John_D._Keene)), CC0
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- [WinDraw Working Model at the Internet Archive](https://archive.org/details/WNDRW10A)
