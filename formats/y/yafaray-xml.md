---
id: yafaray-xml
name: "YafaRay XML scene"
also_known_as: ["YafRay XML"]
kinds: ["3D model or scene"]
extensions: ["xml"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: []
first_released: "<=2019"
date_basis: "sourced limit: version 7.0 of 3D Object Converter, February 2019, for YafRay"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer"]
---

# YafaRay XML scene

Scenes for the free ray tracer YafaRay and its predecessor YafRay, written as XML.

## How to recognise it

An XML file. In the newest version the outermost element is `yafaray_container`, with the attribute `format_version`. The older versions were not looked at.

## Versions and variants

YafRay came first, and YafaRay is a new program that followed it. How far the older files differ from the newer ones was not checked. 3D Object Converter knew files of YafRay with the ending `.ish` by January 2004; how they relate to the XML files was not found.

## What opens it

| Program | What it does |
|---|---|
| YafaRay with libYafaRay-Xml (open source) | draws it |
| 3D Object Converter (Windows, closed) | reads or writes the YafRay kind, by its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reader of the file, outer level](https://raw.githubusercontent.com/YafaRay/libYafaRay-Xml/167b70a0967e5281c217440c1304decfaa2da113/src/import/state_document_root.cc)
- [Reader of the scene](https://raw.githubusercontent.com/YafaRay/libYafaRay-Xml/167b70a0967e5281c217440c1304decfaa2da113/src/import/state_scene.cc)
- [Reader of an object](https://raw.githubusercontent.com/YafaRay/libYafaRay-Xml/167b70a0967e5281c217440c1304decfaa2da113/src/import/state_object.cc)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- [test01.xml](https://raw.githubusercontent.com/YafaRay/libYafaRay-Xml/167b70a0967e5281c217440c1304decfaa2da113/tests/test01/test01.xml), a test of the reader

## Original software

- [libYafaRay-Xml](https://github.com/YafaRay/libYafaRay-Xml/tree/167b70a0967e5281c217440c1304decfaa2da113), the part of YafaRay that reads the files, as source

## Related formats

None known.

## Technical specification

| Element | Inside | Content |
|---|---|---|
| `scene` | the container | everything that is drawn |
| `surface_integrator` | the container | the way the light is worked out |
| `film` | the container | the picture that is made |
| `material`, `light`, `texture`, `accelerator` | `scene` | one of each |
| `object`, `instance` | `scene` | a shape, a copy of one |

In an object, `p` is a point, `n` a normal, `uv` a pair of texture coordinates and `f` a face. `material_ref` names the material for the faces that follow, and `smooth` gives the angle up to which edges are smoothed.

## Open questions and notes

None recorded yet.

## Sources

- [Reader of the file, outer level](https://raw.githubusercontent.com/YafaRay/libYafaRay-Xml/167b70a0967e5281c217440c1304decfaa2da113/src/import/state_document_root.cc)
- [Reader of the scene](https://raw.githubusercontent.com/YafaRay/libYafaRay-Xml/167b70a0967e5281c217440c1304decfaa2da113/src/import/state_scene.cc)
- [Reader of an object](https://raw.githubusercontent.com/YafaRay/libYafaRay-Xml/167b70a0967e5281c217440c1304decfaa2da113/src/import/state_object.cc)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
