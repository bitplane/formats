---
id: spine-atlas
name: "Spine texture atlas"
also_known_as: ["libGDX texture atlas"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["atlas"]
mime_types: []
platforms: ["cross-platform"]
developers: ["Esoteric Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "MIME type", "specification"]
---

# Spine texture atlas

A text file that says where the single pictures lie within one or more large sheets. The sheets are ordinary picture files next to it. The format is based on the texture atlas of the libGDX game library.

## How to recognise it

Plain text without a signature. The first line is the file name of a sheet, and lines such as `size: 640, 480` and `filter: Linear, Linear` follow. The extension is `.atlas`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Spine Runtimes](https://github.com/EsotericSoftware/spine-runtimes/tree/a58210a5f2e4230ddf3a4286b3161d23ba773af0) | the official libraries, with their source, that load the file together with a skeleton |

## Documentation

- [Spine: atlas export format](http://esotericsoftware.com/spine-atlas-format): the whole format, with an example

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Spine skeleton](../s/spine-skeleton.md): the animation that uses the pictures
- [TexturePacker project](../t/texturepacker-tps.md): project file of another program that makes sheets

## Technical specification

From the document of the maker. The file is a list of pages, with an empty line between two pages. Each page is one sheet.

| Line of a page | Meaning |
|---|---|
| first line | file name of the sheet |
| `size` | width and height |
| `format` | how the pixels should be kept in memory, for example `RGBA8888` |
| `filter` | filter for making it smaller and larger |
| `repeat` | `x`, `y`, `xy` or `none` |
| `pma` | `true` if the colours are multiplied by alpha |

The regions of the page follow. Each starts with a line with its name:

| Line of a region | Meaning |
|---|---|
| `index` | number of a frame, or -1 |
| `bounds` | x, y, width and height within the sheet |
| `offsets` | empty pixels cut off at the left and the bottom, then the original width and height |
| `rotate` | `true` for 90 degrees counter-clockwise, or a number of degrees |
| `split`, `pad` | borders of a picture that is stretched in nine parts |

Lines that are left out have default values. Other names may be used for extra data.

## Open questions and notes

- Still to find out: the older form of the file with other property names

## Sources

- Date: no source
- [Spine: atlas export format](http://esotericsoftware.com/spine-atlas-format)
