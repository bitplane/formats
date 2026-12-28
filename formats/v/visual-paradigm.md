---
id: visual-paradigm
name: "Visual Paradigm project (VPP)"
also_known_as: ["VP-UML project"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["vpp", "vpd", "uml"]
mime_types: []
platforms: []
developers: ["Visual Paradigm"]
first_released: "<=2011"
date_basis: "sourced limit: [Visual Paradigm forum](https://forums.visual-paradigm.com/t/access-to-vpp-file-without-opening-visual-paradigm/11756), April 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader", "platform"]
---

# Visual Paradigm project (VPP)

Diagrams of software and business processes from Visual Paradigm, with the model behind them.

## How to recognise it

- Now an SQLite database.
- In 2011 a ZIP file, with folders of mostly XML files inside.

## Versions and variants

- `.vpd` and `.uml` are listed for the web version and for older diagrams. No source on them was found.

## What opens it

| Program | What it does |
|---|---|
| Visual Paradigm (closed) | the original program |
| [vpp-mcp](https://github.com/Nikodem5/vpp-mcp/tree/0f0de36f8dacce20580efd550b1562969991ea3a) (Python, open) | reads and changes class and sequence diagrams, and draws them as PNG |

## Documentation

- [vpp-mcp](https://github.com/Nikodem5/vpp-mcp/tree/0f0de36f8dacce20580efd550b1562969991ea3a): its folder `docs` describes what the author worked out
- [Access to a VPP file](https://forums.visual-paradigm.com/t/access-to-vpp-file-without-opening-visual-paradigm/11756), forum, April 2011

## Samples

None recorded yet.

## Original software

- [Visual Paradigm](https://archive.org/details/tucows_359268_Visual_Paradigm), April 2004, from the Tucows collection
- [Visual Paradigm 11.1](https://archive.org/details/visual-paradigm-windows-11-1-20140502), May 2014, for Windows
- [Download page of the maker](https://www.visual-paradigm.com/download/), trial of the present version

None of them was opened for this page.

## Related formats

- [StarUML model (MDJ, UML)](../s/staruml.md), [Astah and JUDE model (ASTA, JUDE)](../a/astah.md) and [UMLet diagram](../u/umlet-uxf.md): files of other programs for UML

## Technical specification

- In the database, each part of the model or the drawing is one row. The column `DEFINITION` holds it, in a text notation of the makers.

## Open questions and notes

- When the change from ZIP to SQLite came is not known.

## Sources

- [vpp-mcp](https://github.com/Nikodem5/vpp-mcp/tree/0f0de36f8dacce20580efd550b1562969991ea3a)
- [Access to a VPP file](https://forums.visual-paradigm.com/t/access-to-vpp-file-without-opening-visual-paradigm/11756)
