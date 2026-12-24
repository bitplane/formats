---
id: drafix-windows-cad
name: "Drafix Windows CAD"
also_known_as: []
kinds: ["vector"]
extensions: ["cad", "slb", "hom", "por"]
mime_types: []
platforms: ["Windows"]
developers: ["Foresight Resources"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drafixWindowsCADDrawing"]
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# Drafix Windows CAD

The drawing file of Drafix, a 2D CAD program for Windows by Foresight Resources.

## How to recognise it

Byte `0A`, four bytes for the length of the header, then `0B 03` and three digits for the version of the format. The header is a list of strings, and one of them is `Drafix Windows CAD`. Extension `.cad`; `.slb` for symbol libraries.

[AutoSketch](../a/autosketch.md) 5 and later start the same way, with a length of zero and a version from 401 up.

## Versions and variants

| Format version | Program version and date in the file | Numbers |
|---|---|---|
| 100 | 1.11, November 1990 | `FLOAT` |
| 200 | 2.0, 2 January 1992 | `DOUBLE` |
| 230 | 1.0, November 1993 | `DOUBLE` |
| 300 | 3.00, 29 June 1994 | `DOUBLE` |

These are from five samples on [DiscMaster](https://discmaster.textfiles.com/search?format=drafixWindowsCADDrawing), so other versions may exist. TrID also lists a portable drawing, `.por`.

The DOS program of 1986 came first; the first Windows version, 1.00, is dated 1989. Softdesk bought the maker, and QuickCAD 3.01 was the first program to come out of that ([ProQuest](https://www.proquest.com/docview/194301382)). Autodesk bought Softdesk in 1997 ([Mergr](https://mergr.com/autodesk-acquires-softdesk)).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Drafix (Windows, closed) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- At least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=drafixWindowsCADDrawing), dated 1989 to 1998; its search stops at 200

## Original software

- [Drafix 1.x and 2.x](https://winworldpc.com/product/drafix) at WinWorld; 16-bit Windows; writes the format
- [Drafix CAD Professional 3.0](https://archive.org/details/drafix-cad-professional-3.0) (1993) and [Drafix Quick CAD 3.01](https://archive.org/details/drafix_quick_cad_v3.01) on archive.org

## Related formats

- [AutoSketch](../a/autosketch.md): versions 5 and later have the same header, and their version numbers carry on from these

## Technical specification

Seen in five samples; no description was found.

Numbers have the low byte first. The header is a list of tags of one byte, each followed by a string with its length in one byte:

| Tag | Contents | Example |
|---|---|---|
| `0B` | version of the format | `230` |
| `13` | type of the coordinates | `FLOAT` or `DOUBLE` |
| `14` | type of the whole numbers | `SHORT` |
| `0C`, `0D` | version of the program, and its date | `3.00`, `June 29, 1994` |
| `0E` | program | `Drafix Windows CAD` |
| `0F` to `11` | machine, DOS and Windows version | `IBM PC` |
| `12` | copyright | `1989 Foresight Resources Corp.` |

The blocks after it have a tag of one byte and a 32-bit length: `28` for settings, then `52` for each symbol, starting with the symbol's name. Inside them are more tags. A symbol library is a row of small files like this, one per symbol.

## Open questions and notes

- The tags inside the blocks are not worked out

## Sources

- Date: <https://winworldpc.com/product/drafix>
- <https://winworldpc.com/product/drafix>
- [archive.org: Drafix CAD Professional 3.0](https://archive.org/details/drafix-cad-professional-3.0) (catalogue entry)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Drafix Windows CAD drawing)
- Samples on [DiscMaster](https://discmaster.textfiles.com/search?format=drafixWindowsCADDrawing)
