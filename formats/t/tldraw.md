---
id: tldraw
name: "Tldraw"
also_known_as: []
kinds: ["vector"]
extensions: ["tldr"]
mime_types: ["application/vnd.tldraw+json"]
platforms: []
developers: ["tldraw"]
first_released: "2021"
date_basis: "sourced"
registry_ids:
  just_solve: "Tldraw"
  pronom: []
  wikidata: ["Q137039604"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Tldraw

A drawing from tldraw, a drawing program that runs in the web browser. It came out in 2021.

## How to recognise it

A JSON text file with the key `tldrawFileFormatVersion`.

## Versions and variants

| Kind | How to tell |
|---|---|
| older files | the key `document` with a `version` inside |
| version 1 | `tldrawFileFormatVersion` is 1 |

In the source of tldraw 4.2.0, 1 is still the newest number. Each kind of object in the file has a version number of its own.

## What opens it

| Program | What it does |
|---|---|
| tldraw | reads and writes; also opens the older files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tldraw: `file.ts`](https://github.com/tldraw/tldraw/blob/v4.2.0/packages/tldraw/src/lib/utils/tldr/file.ts), the code that reads and writes the files

## Samples

None recorded yet.

## Original software

- [tldraw](https://github.com/tldraw/tldraw), source code

## Related formats

None known.

## Technical specification

A JSON file with three keys at the top:

| Key | What it holds |
|---|---|
| `tldrawFileFormatVersion` | the version of the file, 1 |
| `schema` | a version number for each kind of object |
| `records` | a list of the pages, shapes, pictures and other objects |

Every object in the list has an `id` and a `typeName`, such as `page` or `shape`. The ArchiveTeam wiki has [a full example](https://fileformats.archiveteam.org/wiki/Tldraw).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Tldraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Tldraw), CC0
- <https://github.com/tldraw/tldraw>
- [tldraw: `file.ts`](https://github.com/tldraw/tldraw/blob/v4.2.0/packages/tldraw/src/lib/utils/tldr/file.ts)
