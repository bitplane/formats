---
id: vis-bitmap
name: "VIS bitmap (VIS)"
also_known_as: []
kinds: ["raster"]
extensions: ["vis"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer", "platform", "samples", "specification", "documentation", "original software", "reverse engineering"]
---

# VIS bitmap (VIS)

A picture format known from two lists. The Windows converter Konvertor has "VIS" with the ending `.vis` and reads it with a plug-in. TrID, a program that names files by their bytes, has a "VIS bitmap" with the same ending. That both mean the same format is likely, but not proven.

## How to recognise it

By [TrID](https://mark0.net/soft-trid-e.html) the file starts with the letters `VISF=` (`56 49 53 46 3D`). Its rule rests on 4 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Konvertor (Windows, closed) | reads the file with a plug-in, by its own list |

The program was not run for this page.

## Documentation

No description of the bytes was found.

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Only the first five bytes are known.

## Open questions and notes

- Searched for this name: archive.org (full text) and GitHub. Nothing found is known to be the original program or a sample. The web has not been searched for this name alone yet
- By TrID the ending `.vis` is also used by Visionaire Studio for finished adventure games and by LABTECH Realtime VISION for its displays. Those formats start with other bytes.

## Sources

- Date: no source
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [TrID](https://mark0.net/soft-trid-e.html), its definition "VIS bitmap"
