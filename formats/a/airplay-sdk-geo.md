---
id: airplay-sdk-geo
name: "Airplay SDK model (GEO, MTL)"
also_known_as: ["Marmalade SDK model"]
kinds: ["3D model or scene"]
extensions: ["geo", "mtl"]
mime_types: []
platforms: []
developers: ["Marmalade Technologies Limited"]
first_released: "<=2011"
date_basis: "sourced limit: version 4.60 of 3D Object Converter, March 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation", "date"]
---

# Airplay SDK model (GEO, MTL)

The models and materials of the Airplay SDK, later called Marmalade SDK, a kit for writing games for telephones. The exporters write them as text, and a `.group` file lists what belongs together.

## How to recognise it

By the ending and by class names such as `CIwModel` and `CIwMaterial` in the text.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.geo` with `.mtl` | loads | shapes, materials, texture coordinates | 4.60, March 2011 |

## What opens it

| Program | What it does |
|---|---|
| [bsp4Airplay](https://github.com/marmalade/bsp4Airplay/tree/fe5106fdd2c79bd6d679f33af9a69aca1a5ceb20/trunk/tools/AirplaySDKFileFormats) (C#) | writes the text files of the kit |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

The maker's own description was not found.

- [Marmalade SDK: export a character from 3ds Max](https://gafas3d.blogspot.com/2012/11/marmalade-sdk-export-character-from-3ds.html), 2012, shows which files belong to a character
- bsp4Airplay, [the classes that write the files](https://github.com/marmalade/bsp4Airplay/tree/fe5106fdd2c79bd6d679f33af9a69aca1a5ceb20/trunk/tools/AirplaySDKFileFormats)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

The kit under its later name, for Windows, both from the item [Marmalade SDK collection](https://archive.org/details/marmalade-sdk-collection) on archive.org:

- [Marmalade SDK 5.0.1](https://archive.org/download/marmalade-sdk-collection/marmalade-sdk-5.0.1-278131-windows.exe) (152,828,168 bytes)
- [Marmalade SDK 8.6.0](https://archive.org/download/marmalade-sdk-collection/marmalade-sdk-8.6.0-480999-windows.exe) (1,257,516,648 bytes)

No version with the old name was found.

## Related formats

None known.

## Technical specification

The files are text: a class name, then its fields in braces. The writer linked above shows the names of the fields.

## Open questions and notes

`.skel`, `.skin` and `.anim` files of the same kit hold the skeleton, the weights and the movement.

The name was searched for by itself on archive.org, the code on GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Marmalade SDK: export a character from 3ds Max](https://gafas3d.blogspot.com/2012/11/marmalade-sdk-export-character-from-3ds.html)
- [the classes that write the files](https://github.com/marmalade/bsp4Airplay/tree/fe5106fdd2c79bd6d679f33af9a69aca1a5ceb20/trunk/tools/AirplaySDKFileFormats)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
- Developer: the [Marmalade SDK collection](https://archive.org/details/marmalade-sdk-collection) on archive.org
