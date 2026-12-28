---
id: nacdraw
name: "NACDraw document"
also_known_as: ["NAC"]
kinds: ["vector", "animation"]
extensions: ["nac"]
mime_types: []
platforms: ["Windows"]
developers: ["NAC Geographic Products"]
first_released: "<=1997"
date_basis: "sourced limit: version 2.11, 18 August 1997"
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

# NACDraw document

Drawings of NACDraw, a program for illustrations, simple games, story books and presentations. A file can have moving drawings, music and sounds, buttons and links.

## How to recognise it

Files of version 2 have the texts `BASE THEME`, `VERSION 2.` and `LAYER 000`, `LAYER 001` and so on in them. No fixed first bytes are known.

## Versions and variants

Only version 2 is described, and only by the words in the files. The ending `.nac` has other uses.

## What opens it

| Program | What it does |
|---|---|
| NACDraw (Windows) | the program itself |

The program was not run for this page.

## Documentation

No description of the bytes was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/n/nac-nd-2.trid.xml), made from 30 files

## Samples

None recorded yet.

## Original software

- NACDraw 2.11 (18 August 1997) for Windows, in the [list of the PsL library](http://cd.textfiles.com/pslv5nv10/FILES.BBS) as `NACDRAW2.ZIP`
- `HTML/RES/RESOURCE/GENERAL/NACDRAW/NACDRAW.ZIP` (2,302,620 bytes, 21 November 1997) on the [CD of What PC?, February 1998](https://archive.org/details/wpcfeb-98)

## Related formats

None known.

## Technical specification

The words above show that a drawing has numbered layers and a base theme. The bytes after the start aren't described anywhere that was found.

## Open questions and notes

- Unpack version 2.11 and look at the examples

## Sources

- The date and the maker: [list of the PsL library](http://cd.textfiles.com/pslv5nv10/FILES.BBS)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/n/nac-nd-2.trid.xml)
