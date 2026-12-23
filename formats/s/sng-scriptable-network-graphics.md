---
id: sng-scriptable-network-graphics
name: "SNG (Scriptable Network Graphics)"
also_known_as: []
kinds: ["text or character art"]
extensions: ["sng"]
mime_types: []
platforms: []
developers: ["Eric S. Raymond"]
first_released: "~1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sng"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# SNG (Scriptable Network Graphics)

A text form of [PNG](../p/png.md) by Eric S. Raymond. A PNG file can be turned into text, edited and turned back with nothing lost.

## How to recognise it

Files start with `#SNG`, then a version (optional) and a colon.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| sng | turns PNG into SNG and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sng manual page](http://sng.sourceforge.net/sng.html): describes the whole language
- [Project page](http://sng.sourceforge.net/)

## Samples

- [dexvert samples: sng](https://sembiance.com/fileFormatSamples/image/sng/)

## Original software

- [sng](http://sng.sourceforge.net/): free, open source; writes and reads the format

## Related formats

- [PNG](../p/png.md): what it stands for

## Technical specification

Plain text. Each part of the PNG file has a block with its name and its values in braces. The pixels are in an `IMAGE` block, already unpacked, or as raw `IDAT` blocks.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <http://sng.sourceforge.net/sng.html>
