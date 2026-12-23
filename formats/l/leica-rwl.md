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
needs: ["date", "versions", "specification", "samples"]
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

Not written yet. It shares its signature with [Panasonic RW2](../p/panasonic-raw-rw2.md); how far the two agree was not checked.

## Open questions and notes

- Looked in TrID, LibRaw's source and ImageMagick's format list.

## Sources

- Date: no source
- [libraw](https://github.com/LibRaw/LibRaw)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
