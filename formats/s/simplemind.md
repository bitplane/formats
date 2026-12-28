---
id: simplemind
name: "SimpleMind mind map (SMMX)"
also_known_as: []
kinds: ["vector", "document, catalogue or container"]
extensions: ["smmx"]
mime_types: []
platforms: ["Windows", "macOS", "iOS", "Android"]
developers: ["SimpleApps"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "specification"]
---

# SimpleMind mind map (SMMX)

Mind maps made with SimpleMind. The file is XML, either on its own or packed in a ZIP file.

## How to recognise it

| Kind | Mark |
|---|---|
| packed | ZIP file (`PK 03 04`) with `document/mindmap.xml` at byte 30, as its first member |
| plain | XML, starting with a UTF-8 byte order mark, with the root `simplemind-mindmaps` |

TrID made these from 21 and 46 files.

## Versions and variants

- Packed and plain, as above. The ending is the same.

## What opens it

| Program | What it does |
|---|---|
| jSimpleMind | Java library, BSD licence |
| mindmap-markdown | open source; turns a map into Markdown or an Obsidian canvas |
| SimpleMind (closed) | the original program; can also write OPML and FreeMind `.mm` |

## Documentation

- [jSimpleMind](https://github.com/hervegirod/jSimpleMind/tree/0b741571efe317ed0bd6dd37c10063b3bde232d5)
- [mindmap-markdown](https://github.com/djsudduth/mindmap-markdown/tree/363a58b04da29c7757e0e47c6f9a57bb4c5631aa)
- [SimpleMind, share, export and import](https://simplemind.eu/faq_group/share-export-and-import/): help pages of the makers
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-s.html)

## Samples

- [mindmap-markdown](https://github.com/djsudduth/mindmap-markdown/tree/363a58b04da29c7757e0e47c6f9a57bb4c5631aa) has a test map in its `mindmaps` folder

## Original software

- [Download page of the maker](https://simplemind.eu/download/), full, free and trial editions

It was not opened for this page.

## Related formats

- [MindManager map (MMAP, MMP)](../m/mindmanager.md), [XMind workbook (XMIND)](../x/xmind.md), [MindView and OpenMind map (MVDX, MVD, OMP)](../m/mindview.md) and [iMindMap map (IMX)](../i/imindmap.md) are maps of rival programs
- [JSON Canvas (CANVAS)](../j/json-canvas.md) is the canvas of Obsidian

## Technical specification

- The map is in `document/mindmap.xml`. The open libraries are the best description that was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [jSimpleMind](https://github.com/hervegirod/jSimpleMind/tree/0b741571efe317ed0bd6dd37c10063b3bde232d5)
- [mindmap-markdown](https://github.com/djsudduth/mindmap-markdown/tree/363a58b04da29c7757e0e47c6f9a57bb4c5631aa)
- [SimpleMind, share, export and import](https://simplemind.eu/faq_group/share-export-and-import/)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-s.html)
