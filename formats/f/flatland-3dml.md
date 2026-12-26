---
id: flatland-3dml
name: "Flatland 3DML"
also_known_as: ["Three Dimensional Markup Language", "Flatland spot", "3DML blockset"]
kinds: ["3D model or scene"]
extensions: ["3dml", "3dm", "bset", "block", "style"]
mime_types: ["model/vnd.flatland.3dml"]
platforms: ["Windows"]
developers: ["Flatland"]
first_released: "<=1997"
date_basis: "sourced limit: the year in which 3DML was invented"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Flatland 3DML

3DML describes small three-dimensional worlds for the web. A world, called a "spot", is a grid of blocks: the file gives one character, or two, per block and draws each level of the world as rows of text. The blocks come from a separate package, the blockset. A browser plug-in, Flatland Rover, showed the worlds.

## How to recognise it

A spot is a text file with tags like those of HTML; the first one is `<spot>`. It may also be packed in a ZIP archive, from which the reader takes the first file ending in `.3dml`. A blockset is a ZIP archive with the ending `.bset`.

## Versions and variants

A spot may ask for a minimum version of Rover. The description below follows the source as published in 2000. The later program for Windows 10 was not compared with it.

## What opens it

| Program | What it does |
|---|---|
| Flatland Rover | plug-in of 1997 to 2001 and, from 2017, a program of its own for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Entry in the IANA register of media types, by Michael Powers, January 1999](https://www.iana.org/assignments/media-types/model/vnd.flatland.3dml)
- [Article on 3DML with an example of a spot](https://en.wikipedia.org/wiki/3DML)

## Samples

None recorded yet.

## Original software

- [Source of Flatland Rover as found on 3dml.org in December 2000](https://github.com/docbrown/3dml/tree/6f170bed1ff7f6f9828e70a7bf3d7fe849062d28), under the Flatland Public License

## Related formats

[VRML](../v/vrml.md) was the common format for worlds on the web at the time.

## Technical specification

Spot

- `<spot>` holds a `<head>` and then a `<body>`.
- The head has `<title>`, `<blockset href="…">` with the address of a `.bset` file, and `<map>`. `<map>` gives the dimensions as columns, rows and levels, the style (`single` or `double`) and the scale in pixels, where 256 is the normal size of a block. Tags for the sky, the ground, an "orb" such as the sun, and the light and sound around may follow.
- The body has one `<level>` for each level, from the bottom up. Inside it stand the rows as plain text, one line per row, ended by the closing tag. In the single style each character is the symbol of a block. In the double style two characters form a symbol, and a dot in front of a character means the block with that single symbol. Spaces and tabs between symbols are skipped.
- `<create>` makes a new block symbol from an existing block, with parts changed. `<entrance>`, `<exit>`, `<popup>`, `<sound>`, `<action>`, `<point_light>`, `<spot_light>`, `<imagemap>` and `<player>` add the rest.
- If the head has a `<ground>` tag, the program puts a level of ground below the first one of the map. Above the last one it always adds an empty level.

Blockset

A file `NAME.bset` is a ZIP archive with a file `NAME.style`. This lists the blocks, each with a symbol, if wanted a double symbol and a name, and the file name. The block files lie in the folder `blocks/` of the archive. The style file can also set a sky, a ground and an orb.

Block file

`<block>` with a name and a type. A block built from polygons has these parts, in this order:

- `<vertices>`: each `<vertex>` with its number and three coordinates; the numbers must run from 1 without a gap
- `<parts>`: each `<part>` with a name, texture or colour and other surface settings, and its `<polygon>` tags; a polygon has a number (again from 1), the numbers of its corners, and texture coordinates
- if wanted a tree for sorting the polygons, a light, a sound, an exit and parameters

A sprite block has one part with a picture that always faces the viewer.

## Open questions and notes

The only source for the layout is the program's own. The tag definition on Flatland's site was not found. The ending `3dm` also belongs to the CAD program Rhinoceros.

- Still to find: the tag definition once published by Flatland

## Sources

- Date: <https://en.wikipedia.org/wiki/3DML>
- [Flatland Rover, Fileio.cpp: reading of spots, blocksets and blocks](https://github.com/docbrown/3dml/blob/6f170bed1ff7f6f9828e70a7bf3d7fe849062d28/3dml/Fileio.cpp)
- [Flatland Rover, Parser.cpp: names and values of the tags](https://github.com/docbrown/3dml/blob/6f170bed1ff7f6f9828e70a7bf3d7fe849062d28/3dml/Parser.cpp)
- [Read-me of the published source](https://github.com/docbrown/3dml/blob/6f170bed1ff7f6f9828e70a7bf3d7fe849062d28/README.md)
- [Entry in the IANA register of media types, by Michael Powers, January 1999](https://www.iana.org/assignments/media-types/model/vnd.flatland.3dml)
- [Article on 3DML with an example of a spot](https://en.wikipedia.org/wiki/3DML)
