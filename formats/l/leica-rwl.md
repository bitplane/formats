---
id: leica-rwl
name: "Leica RWL"
also_known_as: []
kinds: ["camera raw"]
extensions: ["rwl"]
mime_types: []
platforms: []
developers: ["Leica Camera"]
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "specification", "samples", "documentation"]
---

# Leica RWL

A raw picture file from some Leica digital cameras.

## How to recognise it

Begins with `49 49 55 00`, the same first bytes as [Panasonic RW2](../p/panasonic-raw-rw2.md).

Names other tools give it: `Leica RAW image`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [LibRaw](https://www.libraw.org/) and programs built on it (ImageMagick) | decodes the raw picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Panasonic RW2](../p/panasonic-raw-rw2.md): same signature

## Technical specification

It shares its signature with [Panasonic RW2](../p/panasonic-raw-rw2.md); how far the two agree was not checked.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9
- Looked in TrID, LibRaw's source and ImageMagick's format list.

## Sources

- Date: no source
- [libraw](https://github.com/LibRaw/LibRaw)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
