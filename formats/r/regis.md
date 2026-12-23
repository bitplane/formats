---
id: regis
name: "ReGIS"
also_known_as: ["Remote Graphic Instruction Set"]
kinds: ["vector"]
extensions: ["regis"]
mime_types: []
platforms: []
developers: ["Digital Equipment Corporation"]
first_released: "1981"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["regis"]
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# ReGIS

Commands for drawing lines, circles, text and filled areas on terminals by Digital (DEC). It first came with the VT125 in July 1981. A program sends the commands as ordinary text.

## How to recognise it

In a stream of text it begins with `ESC P` and a letter `p`, often as `ESC P0p`, and ends with `ESC \`. The extension is `.regis`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| xterm | shows it, as a VT340 terminal |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VT330/VT340 Programmer Reference Manual, volume 2](https://vt100.net/docs/vt3xx-gp/chapter1.html), Digital, 1988: describes all commands
- [Wikipedia: ReGIS](https://en.wikipedia.org/wiki/ReGIS)

## Samples

- [dexvert samples: regis](https://sembiance.com/fileFormatSamples/image/regis/)

## Original software

None recorded yet.

## Related formats

- [Sixel](../s/sixel.md): pictures made of pixels for the same terminals

## Technical specification

There are ten commands, most of one letter, such as `P` (move), `V` (line) and `C` (circle). They work from the place where the pen is. The screen is 800×480, with 0,0 at the top left.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ReGIS>
- [abydos' format list](http://snisurset.net/code/abydos/), line 231
- <https://vt100.net/docs/vt3xx-gp/chapter1.html>
