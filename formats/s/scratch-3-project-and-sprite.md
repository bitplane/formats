---
id: scratch-3-project-and-sprite
name: "Scratch 3 project and sprite"
also_known_as: ["SB3", "Sprite3"]
kinds: ["document, catalogue or container", "raster", "vector", "animation"]
extensions: ["sb3", "sprite3"]
mime_types: []
platforms: ["any"]
developers: ["MIT Media Lab", "Scratch Foundation"]
first_released: "2019"
date_basis: "Scratch 3.0 came out on 2 January 2019, by Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Scratch 3 project and sprite

The files of Scratch 3, a programming language for children. A project (`.sb3`) or a single figure (`.sprite3`) holds pictures, sounds and scripts together. The pictures of a figure are called costumes, and those of the stage backdrops. They are ordinary picture files.

## How to recognise it

It is a ZIP archive with the file `project.json` in a project, or `sprite.json` in a figure. The names of the pictures and sounds are 32 hexadecimal digits with an extension. The MIME type of a project is `application/x.scratch.sb3`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Any ZIP program | takes out the pictures and sounds |
| [Scratch](https://scratch.mit.edu/download) | the program itself, with [open source](https://github.com/scratchfoundation/scratch-editor) |

## Documentation

- [Scratch File Format](https://en.scratch-wiki.info/wiki/Scratch_File_Format), Scratch Wiki: all fields
- [Scratch](https://en.wikipedia.org/wiki/Scratch_(programming_language)), Wikipedia: dates and extensions

## Samples

None recorded yet.

## Original software

- [Scratch Desktop 1.2.0, 3.15.0, 3.25.0 and 3.26.0](https://archive.org/details/scratch-desktop-setups) for Windows. They were not opened for this page.

## Related formats

- [Scratch 2 project and sprite](../s/scratch-2-project-and-sprite.md): the version before
- [Scratch 1 project and sprite](../s/scratch-1-project-and-sprite.md): the first version

## Technical specification

From the Scratch Wiki. The JSON file has the parts `targets`, `monitors`, `extensions` and `meta`. A target is the stage or a figure. In a `.sprite3` file the JSON file holds only that one target. Each costume has:

| Field | Meaning |
|---|---|
| `assetId` | MD5 sum of the picture file |
| `name` | name of the costume |
| `md5ext` | name of the picture file: the sum and the extension |
| `dataFormat` | format of the picture |
| `bitmapResolution` | how much the picture is made smaller; Scratch 3 stores bitmaps at double size |
| `rotationCenterX`, `rotationCenterY` | the point around which the figure turns |

## Open questions and notes

None recorded yet.

## Sources

- [Scratch File Format](https://en.scratch-wiki.info/wiki/Scratch_File_Format)
- [Scratch](https://en.wikipedia.org/wiki/Scratch_(programming_language))
