---
id: scratch-2-project-and-sprite
name: "Scratch 2 project and sprite"
also_known_as: ["SB2", "Sprite2"]
kinds: ["document, catalogue or container", "raster", "vector", "animation"]
extensions: ["sb2", "sprite2"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["MIT Media Lab"]
first_released: "2013"
date_basis: "Scratch 2.0 came out on 9 May 2013, by Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# Scratch 2 project and sprite

The files of Scratch 2, a programming language for children. A project (`.sb2`) or a single figure (`.sprite2`) holds pictures, sounds and scripts together. The pictures of a figure are called costumes. They are ordinary picture files.

## How to recognise it

It is a ZIP archive with the file `project.json` in a project, or `sprite.json` in a figure.

## Versions and variants

The formats of [Scratch 1](../s/scratch-1-project-and-sprite.md) and [Scratch 3](../s/scratch-3-project-and-sprite.md) are different.

## What opens it

| Program | What it does |
|---|---|
| Any ZIP program | takes out the pictures |
| [Scratch 3](https://scratch.mit.edu) | opens `.sb2`; the Scratch Specification says so |

## Documentation

- [Scratch File Format (2.0)](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(2.0)), Scratch Wiki: all fields
- [File format](https://scratchspec.github.io/files), Scratch Specification: which version opens which files
- [Scratch](https://en.wikipedia.org/wiki/Scratch_(programming_language)), Wikipedia: dates and extensions

## Samples

- [Scratch 2 starter projects](https://archive.org/details/scratch-2-starter-projects_202209)

## Original software

- [Scratch 2 Offline Editor](https://archive.org/details/scratch-2_202402), MIT Media Lab

## Related formats

- [Scratch 1 project and sprite](../s/scratch-1-project-and-sprite.md): the version before
- [Scratch 3 project and sprite](../s/scratch-3-project-and-sprite.md): the version after

## Technical specification

From the Scratch Wiki. The media files are in the same archive. Their names are a number and an extension. Each costume in the JSON file has:

| Field | Meaning |
|---|---|
| `costumeName` | name of the costume |
| `baseLayerID` | number of the picture file |
| `baseLayerMD5` | MD5 sum of the picture file, with its extension |
| `bitmapResolution` | pixels of the picture for one pixel of the screen, 1 or 2 |
| `rotationCenterX`, `rotationCenterY` | the point around which the figure turns, from the top left |
| `textLayerID`, `textLayerMD5` | a second picture with the drawn text, in costumes from Scratch 1.4 |

A project that came straight from Scratch's server has -1 as the numbers.

## Open questions and notes

None recorded yet.

## Sources

- [Scratch File Format (2.0)](https://en.scratch-wiki.info/wiki/Scratch_File_Format_(2.0))
- [File format](https://scratchspec.github.io/files)
- [Scratch](https://en.wikipedia.org/wiki/Scratch_(programming_language))
