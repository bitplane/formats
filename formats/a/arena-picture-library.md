---
id: arena-picture-library
name: "Arena picture library"
also_known_as: ["Rockwell Arena Picture Library"]
kinds: ["vector", "raster"]
extensions: ["plb"]
mime_types: []
platforms: ["Windows"]
developers: ["Rockwell Automation"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "original software", "reverse engineering"]
---

# Arena picture library

Libraries of small pictures for Arena, a simulation program that shows a model at work as an animation. The pictures stand for the things that move through a model and for its resources, such as people and machines.

## How to recognise it

By TrID's list, from 8 files, a library is an OLE compound file (`D0 CF 11 E0 A1 B1 1A E1`) with a stream named `Contents`. The texts `Copyright (C) Rockwell Software`, `Document Type`, `Document Version` and `Product Version` stand in all of the files, in capitals or small letters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Arena (Windows, closed) | the program itself; its picture editor draws and changes the pictures |

## Documentation

No description of the file was found.

- [Page 129 of the Arena User's Guide](https://www.manualsdir.com/manuals/579995/rockwell-automation-arena-users-guide.html?page=137), "Arena .plb picture files"
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/plb.trid.xml), from 8 files

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "Arena" with Rockwell and Systems Modeling. Of the maker's site arenasimulation.com the web archive has download pages of 2001 to 2007, with small helper programs only. Its present download page did not answer.

## Related formats

None known.

## Technical specification

Only the container is known; the stream `Contents` isn't described anywhere that was found.

## Open questions and notes

- The guide says that pictures can be used as entity, resource and global pictures alike, that they can be drawn in Arena's picture editor, and that the Arena Symbol Factory adds more of them.
- `BasicProcess.plb` comes with Arena. Its pictures include a report, a bike, an airplane, a man, a woman, coloured balls and pages, a truck and a van.
- Whether the pictures are kept as lines, as pixels or as both isn't known.

## Sources

- Date: no source
- [Page 129 of the Arena User's Guide](https://www.manualsdir.com/manuals/579995/rockwell-automation-arena-users-guide.html?page=137)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/plb.trid.xml)
