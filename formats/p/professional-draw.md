---
id: professional-draw
name: "Professional Draw"
also_known_as: []
kinds: ["vector"]
extensions: ["pdraw", "page", "clips", "pdfont"]
mime_types: []
platforms: ["Amiga"]
developers: ["Gold Disk"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Professional Draw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["professionalDraw"]
opened_by: "library"
status: researched
needs: []
---

# Professional Draw

Drawings from Professional Draw, a vector drawing program for the Amiga by Gold Disk. It has four kinds of file: whole documents, single pages, clips, which are named drawings to reuse, and fonts. Its colour lists are files too.

## How to recognise it

| Kind | Extension | How it begins |
|---|---|---|
| Document | `.pdraw` | `08 08 09`, a version byte, then `Professional Draw V` and the version in ASCII |
| Page | `.page` | a version byte, `09 08 08`, then the same text |
| Clips | `.clips` | `PDPF`, then the size of the file in 4 bytes, then `COLR` |
| Font | `.pdfont` | `PDFF`, then the size of the file |
| Colour list | not recorded | `PPCF`, then the size of the file |

Numbers are big-endian.

Names other tools give it: `Professional Draw clip`, `Professional Draw document`, `Professional Draw page`.

## Versions and variants

| Version byte | Text in the file | Written by | What changed |
|---|---|---|---|
| `0C` | `V1.0` | 1.0, and a beta of 1.1 | Nine colours are left out of the palette |
| `0E` | `V1.1` | an alpha of 2.0 | A layout of its own, which versions 2.0 and 3.03 call corrupt |
| `0E` | `V2.0` | 2.0 | Larger object records |
| `0F` | `V3.03` | 3.03 (1992) | Gradients, turned bitmaps and names for objects |

These are the versions of documents and pages. From the format notes of `pillow-prodraw`. Clips have no version number, but those from 1.0 lack a few of the later parts.

## What opens it

| Program | What it does |
|---|---|
| [pillow-prodraw](https://pypi.org/project/pillow-prodraw/) (Pillow plugin) | draws documents, pages, clips and fonts from versions 1 to 3, and writes clips. It does not draw the bitmaps and EPS pictures a page refers to, because those are files of their own |
| Soft-Logik Convert (Amiga, closed) | turns clips into [IFF DR2D](../d/dr2d.md), except gradient fills and dashed lines |
| [DSImportClip](https://aminet.net/package/util/rexx/DSImportClip) (Amiga) | a script that loads clips into DrawStudio, with a converter by Soft-Logik |
| dexvert | identifies only |

This comes from the tools' own documentation and the wiki. No files have been opened to test it.

## Documentation

- [Format notes of pillow-prodraw](https://bitplane.net/dev/python/pillow-prodraw/format.html): the full layout of clips, fonts and documents, worked out from sample files and from the code of Professional Draw 3.03
- [Professional Draw 2.0](http://www.classicamiga.com/content/view/5037/62/) at classicamiga.com: about the program

## Samples

- [Test files of pillow-prodraw](https://github.com/bitplane/pillow-prodraw/tree/master/tests/data): made with versions 1.0, 2.0, an alpha of 2.0 and 3.03, with pictures of what 3.03 prints for each page
- [dexvert samples: professionalDraw](https://sembiance.com/fileFormatSamples/image/professionalDraw/)

## Original software

- [Professional Draw 3.03](https://aminet.net/package/gfx/edit/PDRAW3-303) for the Amiga, on Aminet

## Related formats

- [IFF DR2D](../d/dr2d.md): Convert writes it

## Technical specification

From the [format notes of pillow-prodraw](https://bitplane.net/dev/python/pillow-prodraw/format.html), which have every field.

**Units.** Lengths are signed 32-bit numbers, 76,800 to the inch, with y pointing down. Colours have 4 bits each for red, green and blue, and clip files also hold values for printing in four inks.

**Clip files** are made of parts with a 4-letter tag and a length. First comes the palette, then any number of named drawings. An object is a set of Bézier curves (`BEZ4`), an ellipse (`CIRC`) or a grid (`GRID`), with its line, fill and gradient. Letters are stored as curves, and also keep their character code.

**Documents and pages** have a header, then parts with a tag, a length and a checksum. The parts are copies of the program's own records in memory, so their sizes differ from version to version. The first page is the artboard around the others and never prints. Bitmaps and EPS pictures are stored only as the names of other files.

**Fonts** are a clip for each character, with 16-bit points at 4,080 to the em.

## Open questions and notes

- The notes mark a few fields as guesses, such as some of the colour flags and the last byte of a letter's record.
- Version 3.03 prints some older files in the wrong colours: it drops colours whose names repeat, and does not know one grey of version 1.0.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Professional_Draw>
- [pillow-prodraw](https://github.com/bitplane/pillow-prodraw) 0.2.0, 23 December 2026: its readme, format notes and list of test files
- Convert: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Professional_Draw), CC0
- [Convert's readme](https://discmaster.textfiles.com/view/1049/Amiga%20Format%20CD38%20%281999-03-15%29%28Future%20Publishing%29%28GB%29%28Track%201%20of%203%29%5B!%5D%5Bissue%201999-04%5D.iso/-websites-/haage%26partner/ftp/softlogik/convert.lha/ReadMe.Now) (on DiscMaster, from the ArchiveTeam wiki; not checked)
- [dexvert: `src/format/image/professionalDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/professionalDraw.js)
