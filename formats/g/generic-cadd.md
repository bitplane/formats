---
id: generic-cadd
name: "Generic CADD"
also_known_as: []
kinds: ["vector"]
extensions: ["gcd", "dwg"]
mime_types: []
platforms: ["DOS"]
developers: ["Generic Software", "Autodesk"]
first_released: "~1985"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["genericCADD"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Generic CADD

The drawing format of Generic CADD, a cheap design program for DOS by Generic Software. Autodesk bought the company in 1991.

## How to recognise it

The text `GENERIC CADD Ver` at offset 6, after a byte that gives its length. Extension `.gcd` in version 6 and `.dwg` in version 5, though these are not AutoCAD drawings. [Giga Cad](../g/giga-cad.md) for the Commodore 64 also uses `.gcd`.

## Versions and variants

| First bytes | Text | Extension |
|---|---|---|
| `01 2E 02`, `01 E7 02` | `GENERIC CADD Version 5.0` | `.dwg` |
| `03 EA 04` | `GENERIC CADD Ver 6.0`, `6.0.1`, `6.1.3.0` | `.gcd` |

These are from five samples. Version 6 of the program is from 1992.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| General CADD (Windows, commercial) | the successor: reads the files and saves them as DWG and DXF |
| Generic CADD 6.1 (DOS, commercial) | the original program. Its tool `ACADCVT` converts to and from AutoCAD's DWG and DXF ([read-me](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME)) |

## Documentation

- [`READ.ME` of version 6.1](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME): corrections to the manual; nothing on the file

## Samples

- 145 files on [DiscMaster](https://discmaster.textfiles.com/search?format=genericCADD), dated 1988 to 1997

## Original software

- [Generic CADD 6](https://archive.org/details/CADD6) (1992), DOS, archive.org; writes the format
- [Limited demo of version 6.0](https://archive.org/details/Autodesk.Generic.CADD.v6.0.Limited.Demo.Version-31713-PN.75592D1-DOS-5.25HD) (1992), DOS, archive.org

## Related formats

None recorded yet.

## Technical specification

No description was found. In the five samples the first 40 bytes hold the text, padded with zeros. After it come settings: 4-byte floating-point numbers with the low byte first, and the names of the current font and fill pattern, such as `BRICKS`. How the objects are stored was not worked out.

The program has 256 layers. Components, its name for symbols, can carry attributes, whose names have up to 12 characters ([read-me](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME)).

## Open questions and notes

None recorded yet.

## Sources

- Date limit: a sample from August 1988 on [DiscMaster](https://discmaster.textfiles.com/search?format=genericCADD)
- [`READ.ME` of version 6.1](https://discmaster.textfiles.com/view/33128/prog64_69.zip/prog64_69/PROG_67/GC2D61-2.ZIP/MISC.EXE/READ.ME)
- <https://www.file-extensions.org/extension/gcd>
- <https://archive.org/details/CADD6>
- [archive.org: Generic CADD 6](https://archive.org/details/CADD6) (catalogue entry)
