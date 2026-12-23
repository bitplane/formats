---
id: dia
name: "Dia"
also_known_as: []
kinds: ["vector"]
extensions: ["dia"]
mime_types: []
platforms: ["Unix", "Windows", "macOS"]
developers: ["Alexander Larsson"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "Dia"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Dia

Dia is a free diagram editor for Linux, Windows and macOS, first written by Alexander Larsson. Its files hold flowcharts, network diagrams, UML diagrams and the like as XML, normally compressed with gzip.

## How to recognise it

Extension `.dia`. Most files are gzip data (`1F 8B`). Unpacked or saved plain, they start with `<?xml version="1.0" encoding=` and use a namespace at `www.lysator.liu.se`.

## Versions and variants

No list of file versions was found. The program was first released on 31 August 1998; 0.97.3 (2014) is the last stable release.

## What opens it

| Program | What it does |
|---|---|
| Dia | original program: reads and writes; exports PNG, SVG, EPS, WMF, DXF, VDX and others |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dia's home page](https://wiki.gnome.org/Apps/Dia) (old wiki, no longer updated)
- [Dia (software)](https://en.wikipedia.org/wiki/Dia_%28software%29) on Wikipedia

## Samples

None recorded yet.

## Original software

- [Dia installer](http://sourceforge.net/projects/dia-installer/files/), open source; writes the format

## Related formats

- [Visio](../v/visio.md): the program that inspired Dia
- [DataDiagrammingML](../d/datadiagrammingml.md): Dia can export it

## Technical specification

An XML document of diagram settings, layers and objects. Each object has a type name and a list of named attributes. Custom shapes are separate XML files that use part of SVG.

## Open questions and notes

The source repository at gitlab.gnome.org refused automated requests, so the DTD there was not read.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dia_(software)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dia), CC0
- <https://wiki.gnome.org/Apps/Dia>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Dia drawing (uncompressed))
