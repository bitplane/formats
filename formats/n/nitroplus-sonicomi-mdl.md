---
id: nitroplus-sonicomi-mdl
name: "SoniComi model"
also_known_as: ["Nitroplus MDL"]
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Nitroplus"]
first_released: "<=2016"
date_basis: "sourced limit: the game for Windows, July 2016"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# SoniComi model

3D models of the Japanese games SoniComi and Motto! SoniComi by Nitroplus.

## How to recognise it

The file starts with the text `BINVRSN{`, followed by a version number as text and a closing brace.

## Versions and variants

There are base models and files with shapes to blend into them. 3D Object Converter lists the files of the two games apart. How they differ was not found.

## What opens it

| Program | What it does |
|---|---|
| NitroMdlConv (open source) | turns it into Collada |
| nipa (open source) | unpacks the archives of the games |
| 3D Object Converter (Windows, closed) | reads it, by its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NitroMdlConv](https://github.com/SilkReyn/NitroMdlConv/tree/29ebd3bb0a8caaf0420dbc14e13affcad8b0f196)
- [Its reader of the file](https://raw.githubusercontent.com/SilkReyn/NitroMdlConv/29ebd3bb0a8caaf0420dbc14e13affcad8b0f196/src/CMdlFileNavigator.cs)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

None recorded yet.

## Original software

- [SoniComi](https://archive.org/details/sonicomi_202601), Windows, July 2016. Perhaps a changed copy: a picture in the item is named after a crack; no unchanged copy was found. It was not opened for this page.

## Related formats

None known.

## Technical specification

After the version come sections, each with a name of 4 letters:

| Name | Content |
|---|---|
| `FRME` | tree of frames |
| `MESH` | geometry |
| `CLSN` | shapes for collisions |

In the game the files are packed in an archive that is compressed and encrypted.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [SoniComi](https://archive.org/details/sonicomi_202601), July 2016
- [NitroMdlConv](https://github.com/SilkReyn/NitroMdlConv/tree/29ebd3bb0a8caaf0420dbc14e13affcad8b0f196)
- [Its reader of the file](https://raw.githubusercontent.com/SilkReyn/NitroMdlConv/29ebd3bb0a8caaf0420dbc14e13affcad8b0f196/src/CMdlFileNavigator.cs)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
