---
id: minder
name: "Minder mind map (MINDER)"
also_known_as: []
kinds: ["vector", "document, catalogue or container"]
extensions: ["minder"]
mime_types: []
platforms: ["Linux"]
developers: ["Trevor Williams"]
first_released: "2018"
date_basis: "sourced: [release 1.0.0 of Minder](https://github.com/phase1geo/Minder/releases/tag/1.0.0), first version of the program, 26 June 2018"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Minder mind map (MINDER)

Mind maps made with Minder, an open source program for elementary OS and other Linux systems.

## How to recognise it

- The program's own code opens the file as an archive, which may be packed with gzip, and looks for a member called `map.xml`. A plain XML file is also tried.

## Versions and variants

- Archive with `map.xml`, or plain XML. The program asks what to do with files of the older kind.

## What opens it

| Program | What it does |
|---|---|
| Minder | the original program, open source; also reads OPML, FreeMind, Freeplane, Mermaid and XMind |

## Documentation

- [Minder](https://github.com/phase1geo/Minder/blob/797e146a8bdc0a80c6158839218fb667e881644f/README.md)
- [Document.vala](https://github.com/phase1geo/Minder/blob/797e146a8bdc0a80c6158839218fb667e881644f/src/Document.vala): the code that opens and saves the file

## Samples

None recorded yet.

## Original software

- [Releases of Minder](https://github.com/phase1geo/Minder/releases), source code

It was not opened for this page.

## Related formats

- [XMind workbook (XMIND)](../x/xmind.md) can be brought in

## Technical specification

- `map.xml` holds the map. The code that reads it is the only description that was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Minder](https://github.com/phase1geo/Minder/blob/797e146a8bdc0a80c6158839218fb667e881644f/README.md)
- [Document.vala](https://github.com/phase1geo/Minder/blob/797e146a8bdc0a80c6158839218fb667e881644f/src/Document.vala)
