---
id: 3dmlw
name: "3DMLW, 3D Markup Language for Web"
also_known_as: ["3D Markup Language for Web"]
kinds: ["3D model or scene"]
extensions: ["3dmlw"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["3D Technologies R&D"]
first_released: "<=2009"
date_basis: "sourced limit: the maker's site in August 2009 offers version 1.0.5 of June 2009, [3DMLW](http://web.archive.org/web/20090827072954id_/http://www.3dmlw.com/)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# 3DMLW, 3D Markup Language for Web

3DMLW describes pages with flat and three-dimensional content in XML, much as HTML describes text. A plug-in showed them in the web browser, and a program of its own on the desktop. The maker, 3D Technologies R&D of Estonia, published the source under the GPL. A page can hold buttons and text boxes, boxes and meshes, particles, sound and scripts in Lua, and can exchange data with a server.

## How to recognise it

XML text. The root element is `<document>`, and inside it stand `<content2d>` and `<content3d>`. `<document>` alone is a common name, so look for one of the other two.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 3DMLW | the maker's plug-in and viewer with source; the last version known here is 1.0.5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reference of the tags](http://web.archive.org/web/2009id_/http://www.3dmlw.com/?id=10498), archive copy; the pages on the single tags were not archived
- [3DMLW at Wikipedia](https://en.wikipedia.org/wiki/3DMLW), with a sample document
- [About 3DMLW](http://web.archive.org/web/2010id_/http://www.3dmlw.com/?id=10463), archive copy

## Samples

None recorded yet.

## Original software

- [3DMLW at SourceForge](https://sourceforge.net/projects/dmlw/)

## Related formats

- [X3D](../x/x3d.md) and [VRML](../v/vrml.md): the ISO formats for three-dimensional web pages
- [COLLADA](../c/collada.md): another XML format for models

## Technical specification

A small document, after the sample at Wikipedia and the list of tags:

```
<?xml version="1.0" standalone="yes"?>
<document>
  <content2d>
    <area width="200" height="100" color="#C0C0C0FF" />
  </content2d>
  <content3d id="content" camera="{#cam}">
    <camera id="cam" class="view" x="-10" y="-30" z="90" />
    <box name="b" width="20" height="20" depth="20" color="red" />
  </content3d>
</document>
```

A colour is a name or `#RRGGBBAA`. `{#name}` refers to the element with that `id`. Scripts are Lua, inside `<script type="text/x-lua">`.

The elements, grouped as in the maker's reference:

| Group | Elements |
|---|---|
| flat content | `area` `content2d` `button` `checkbutton` `radiobutton` `radiogroup` `submit` `scrollbar` `textbox` `image` `text` `break` `subtext` |
| three-dimensional content | `content3d` `camera` `box` `mesh` `object` `group` `control` `point` `spline` `particlesystem` with `attractor` and `emitter` |
| parts of a mesh | `vertices` `vertex` `normals` `normal` `texcoords` `texcoord` `faces` `face` |
| events | `collision` `keyboard` `mouse` `network` `update` |
| connections | `client` `query` `server` |
| scripts | `script` `add` `call` `change` `debug` `define` `defined` `include` `random` `remove` `send` |
| style | `stylesheet` `style` `class` `default` with parts for borders, lights, physics, spacing, position, shaders and fonts |
| sound | `sound` `soundsource` |

Models can also come from other files: `.3ds`, `.obj`, `.an8` and `.blend`. Pictures are `.tga`, `.jpg` and `.png`, sound is `.wav` and `.ogg`.

## Open questions and notes

- The attributes of most elements, the units and the direction of the axes are not given in the pages that were opened. The source on SourceForge has a schema; its server refuses automatic readers, so it was not opened.
- A web search found no reader besides the maker's own; Wikipedia names none either.
- Still to find: the schema (XSD) and the pages on single tags

## Sources

- [Reference of the tags](http://web.archive.org/web/2009id_/http://www.3dmlw.com/?id=10498)
- [3DMLW at Wikipedia](https://en.wikipedia.org/wiki/3DMLW)
- [About 3DMLW](http://web.archive.org/web/2010id_/http://www.3dmlw.com/?id=10463)
