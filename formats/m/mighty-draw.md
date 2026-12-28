---
id: mighty-draw
name: "Mighty Draw drawing"
also_known_as: ["Mighty Draw library"]
kinds: ["vector"]
extensions: ["mig", "mwl", "mdl"]
mime_types: []
platforms: ["Windows", "DOS", "Classic Mac OS"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: a review of Mighty Draw in PCM, August 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "developer", "samples", "reverse engineering"]
---

# Mighty Draw drawing

Drawings and symbol libraries of Mighty Draw, a cheap and simple drawing program for posters, charts, maps, newsletters and greeting cards. Its libraries hold hundreds of ready-made symbols. There were versions for DOS, Windows and the Macintosh.

## How to recognise it

By TrID's list:

| File | How it starts | Made from |
|---|---|---|
| drawing, `.mig` | `Mighty Draw drawing`, then 1A in hexadecimal | 10 files |
| library for Windows, `.mwl` | `Mighty Draw Window`, then 1A | 3 files |
| library for DOS, `.mdl` | `FD FF`, then `00 44 00 44 00` at offset 3 | 67 files |

Many other programs use the ending `.mdl`, mostly for 3D models.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Mighty Draw (Windows 95, 98 and ME, closed) | the program itself; it imports WMF, BMP and PCX |

## Documentation

No description was found.

- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mdraw-mig.trid.xml), from 10 files
- [TrID's definition of the Windows library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mdraw-mwl.trid.xml), from 3 files
- [TrID's definition of the DOS library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mdraw-mdl.trid.xml), from 67 files
- [Mighty Draw for Windows](https://www.theliquidateher.com/mightydraw-windows.html) at the shop that sells it
- [Reviews of Mighty Draw](https://www.theliquidateher.com/review-mightydraw.html) at the same shop

## Samples

- Of the Macintosh version, on the [CD](https://archive.org/details/mighty-draw), without endings: `Macintosh/Mighty Draw 1.1/Sample Drawings/Organizational Chart` (2,526 bytes), `Bar Chart` (4,105), `Flowchart` (5,268), and the libraries `Symbol Libraries/Creatures` (8,350) and `Maps3` (8,362)
- No `.mig` or `.mwl` file was found on its own; those of the Windows version are probably packed in its installer

## Original software

- [Trial versions](https://www.theliquidateher.com/demos.html) at the shop: Mighty Draw for Windows (1.1 MB) and for the Macintosh (120 KB), both dated 23 March 2001
- [CD of Mighty Draw](https://archive.org/details/mighty-draw), July 1997: the versions for Windows (installer of July 1995) and for the Macintosh (1.1), with a manual, `PC/MANUAL.PDF`

They were not opened for this page. By the shop, the Windows program doesn't run under Windows NT, 2000 or XP.

## Related formats

- [Windows Metafile](../w/windows-metafile.md): one of the kinds of picture that it imports

## Technical specification

The layout isn't known beyond the first bytes.

## Open questions and notes

- The shop's pages don't say who wrote the program.
- Whether the Macintosh version writes the same files isn't known.

## Sources

- Date: [reviews at the shop's site](https://www.theliquidateher.com/review-mightydraw.html), which quote PCM of August 1993
- [TrID's definition of the drawing](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mdraw-mig.trid.xml)
- [TrID's definition of the Windows library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mdraw-mwl.trid.xml)
- [TrID's definition of the DOS library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mdraw-mdl.trid.xml)
- [Mighty Draw for Windows](https://www.theliquidateher.com/mightydraw-windows.html)
