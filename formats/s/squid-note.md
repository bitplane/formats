---
id: squid-note
name: "Squid note (SQUIDNOTE)"
also_known_as: ["Papyrus note", "papyrus.bak"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["squidnote", "page"]
mime_types: []
platforms: ["Android"]
developers: ["Steadfast Innovation"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Squid note (SQUIDNOTE)

Handwritten notes from Squid, an Android app that was called Papyrus before.

## How to recognise it

A ZIP file (`PK 03 04`) with an SQLite database inside.

## Versions and variants

| File | What it is |
|---|---|
| `.squidnote` | exported notes |
| `papyrus.bak` | backup of all notes: a ZIP file with `info.json`, `papyrus.db` and the folder `data/pages` |

## What opens it

| Program | What it does |
|---|---|
| Squid (closed) | the original program |
| [AbelNotes, import of Squid notes](https://github.com/abelnotes/abelnotes/pull/59) (open; added on 9 December 2026) | reads strokes and PDF backgrounds, not text boxes and pictures |
| [Squid Decoder](https://github.com/haxelion/squid_decoder/tree/97b706848c3e563807a0f58056c8fcfc8c2799c3) (Python 2, open) | turns one page into SVG: strokes, ellipses and text |

## Documentation

- [Squid Decoder](https://github.com/haxelion/squid_decoder/tree/97b706848c3e563807a0f58056c8fcfc8c2799c3): with a `.proto` file for the pages
- [AbelNotes, import of Squid notes](https://github.com/abelnotes/abelnotes/pull/59)

## Samples

None recorded yet.

## Original software

- [Squid](https://play.google.com/store/apps/details?id=com.steadfastinnovation.android.projectpapyrus), Steadfast Innovation, for Android

It was not opened for this page.

## Related formats

None known.

## Technical specification

- Each page is a file in Protocol Buffers form. Its name is a long random number (UUID).
- The database tells which page belongs to which note and notebook.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Squid Decoder](https://github.com/haxelion/squid_decoder/tree/97b706848c3e563807a0f58056c8fcfc8c2799c3)
- [AbelNotes, import of Squid notes](https://github.com/abelnotes/abelnotes/pull/59)
