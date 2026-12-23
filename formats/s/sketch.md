---
id: sketch
name: "Sketch"
also_known_as: []
kinds: ["vector"]
extensions: ["sketch"]
mime_types: []
platforms: ["Macintosh"]
developers: ["Sketch B.V."]
first_released: "2010"
date_basis: "sourced"
registry_ids:
  just_solve: "Sketch"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Sketch

The drawing format of Sketch, a vector drawing program for the Mac by Sketch B.V., formerly Bohemian Coding. The program came out on 7 September 2010.

## How to recognise it

Files from version 43 on are ZIP files, with `meta.json` and `document.json` inside.

## Versions and variants

| Written by | Format |
|---|---|
| versions before 43 | binary; the wiki says SQLite |
| version 43 and later | ZIP file with JSON inside |

## What opens it

| Program | What it does |
|---|---|
| Sketch open file format | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Sketch: File format](https://developer.sketch.com/file-format/): the official description
- [sketch-document](https://github.com/sketch-hq/sketch-document): the official schemas
- [Why You Need to Know About Sketch's New File Format](https://www.sitepoint.com/need-know-sketchs-new-file-format/)
- [Wikipedia: Sketch](https://en.wikipedia.org/wiki/Sketch_(software))

## Samples

The official repository has [test files](https://github.com/sketch-hq/sketch-document/tree/4493900abbfa49ae82fbcb8ad85cccf2cc2256b0/packages/file/src/__tests__) and reference files.

## Original software

- [Sketch](https://www.sketch.com/): writes the format; still sold

## Related formats

- [Skencil SK](../s/skencil-sk.md): a different program, once also called Sketch

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

There are a lot of other things named Sketch, such as [Skencil SK](../s/skencil-sk.md), [EPOC Sketch](../e/epoc-sketch.md), and [AutoSketch](../a/autosketch.md).

### Format details

Apparently, Sketch formats through v42 are based on [SQLite](https://fileformats.archiveteam.org/wiki/SQLite). Later versions are based on [JSON](https://fileformats.archiveteam.org/wiki/JSON).

### Format documentation

- [sketch file format](https://developer.sketch.com/file-format/).

### Reference files

- [Sketch reference files (.tgz)](https://github.com/sketch-hq/sketch-document/blob/4493900abbfa49ae82fbcb8ad85cccf2cc2256b0/.yarn/cache/%40sketch-hq-sketch-reference-files-2.3.0.tgz)
- [Sketch test files](https://github.com/sketch-hq/sketch-document/tree/4493900abbfa49ae82fbcb8ad85cccf2cc2256b0/packages/file/src/__tests__)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Sketch>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sketch), CC0
- <https://developer.sketch.com/file-format/>
- <https://en.wikipedia.org/wiki/Sketch_(software)>
- <https://www.sitepoint.com/need-know-sketchs-new-file-format/>
