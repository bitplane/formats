---
id: mindmanager
name: "MindManager map (MMAP, MMP)"
also_known_as: ["Mindjet MindManager", "MindManager XML map"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["mmap", "mmat", "xmmap", "xmmat", "mmp"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Mindjet", "Corel"]
first_released: "1998"
date_basis: "sourced: [Wikipedia on MindManager](https://en.wikipedia.org/wiki/MindManager), first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# MindManager map (MMAP, MMP)

Mind maps: a subject in the middle, with branches, notes, icons and pictures around it. There are two unrelated layouts, an older binary one and a newer one that is a ZIP file with XML.

## How to recognise it

| Ending | Start |
|---|---|
| `.mmap` | a ZIP file (`PK 03 04`) that holds `Document.xml` |
| `.mmp` | the digit `2`, in the 18 files that TrID was made from. This is too little to go by alone |

## Versions and variants

| Ending | What it is |
|---|---|
| `.mmp` | map of the versions before 5 (2002) |
| `.mmap` | ZIP with XML, since version 6, also called X5 |
| `.mmat` | template |
| `.xmmap`, `.xmmat` | map and template as XML, going by their names in lists of endings; no file was seen |

## What opens it

| Program | What it does |
|---|---|
| OpenMMap | open source; opens, changes and saves `.mmap` |
| FreeMind | open source; its wiki tells how to bring in maps of MindManager 4.0 and X5 |
| MindManager (closed) | the original program |

## Documentation

- [File formats wiki, MindManager formats](http://fileformats.archiveteam.org/wiki/Mind_Manager_formats)
- [OpenMMap](https://github.com/hejazifar/OpenMMap/blob/2fa80b0378a84e37a928bb3b5794b7c99523f944/README.md): tells what is in the ZIP file
- [FreeMind wiki, import and export](https://freemind.sourceforge.io/wiki/index.php/Import_and_export)
- [Wikipedia, MindManager](https://en.wikipedia.org/wiki/MindManager)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-m.html)

## Samples

- [OpenMMap](https://github.com/hejazifar/OpenMMap/blob/2fa80b0378a84e37a928bb3b5794b7c99523f944/README.md) has `examples/Sample.mmap` in its repository

## Original software

- [MindManager 9.1.157](https://archive.org/details/20240819_20240819_0748), 2010, for Windows, with the user guide

It was not opened for this page.

## Related formats

- [XMind workbook (XMIND)](../x/xmind.md), [SimpleMind mind map (SMMX)](../s/simplemind.md), [MindView and OpenMind map (MVDX, MVD, OMP)](../m/mindview.md) and [iMindMap map (IMX)](../i/imindmap.md) are maps of rival programs

## Technical specification

From OpenMMap, not from the makers:

- `Document.xml` is the map. `bin/` holds pictures and attached files. `xsd/` holds the maker's own XML schema, so every map carries its description with it.
- Main elements: `ap:Topic`, `ap:SubTopics`, `ap:Text`, `ap:NotesGroup`, `ap:Task`, `ap:IconsGroup`, `ap:Relationships`.
- Sizes are in millimetres.

## Open questions and notes

- The layout of the older `.mmp` was not found described anywhere.

## Sources

- [File formats wiki, MindManager formats](http://fileformats.archiveteam.org/wiki/Mind_Manager_formats)
- [OpenMMap](https://github.com/hejazifar/OpenMMap/blob/2fa80b0378a84e37a928bb3b5794b7c99523f944/README.md)
- [FreeMind wiki, import and export](https://freemind.sourceforge.io/wiki/index.php/Import_and_export)
- [Wikipedia, MindManager](https://en.wikipedia.org/wiki/MindManager)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-m.html)
