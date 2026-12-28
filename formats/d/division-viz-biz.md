---
id: division-viz-biz
name: "Division VIZ and BIZ geometry"
also_known_as: ["VIZ", "BIZ", "Virtual Geometry Interchange", "VGI", "V2Z", "VMZ", "B2Z", "BMZ", "VGF"]
kinds: ["3D model or scene"]
extensions: ["viz", "biz", "v2z", "vmz", "b2z", "bmz", "vgf"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Division"]
first_released: "1993"
date_basis: "sourced: the first revision of the specification is of March 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "original software"]
---

# Division VIZ and BIZ geometry

Objects for the virtual reality software of the British company Division, dVS and dVISE. VIZ is text and BIZ is the same in binary. Both exist as geometry files and as material files. Textures are in a third format, [Division VTX texture](../d/division-vtx.md).

## How to recognise it

| First eight bytes | Kind | Endings |
|---|---|---|
| `DIV-VIZ2` | text | `.v2z` geometry, `.vmz` materials |
| `DIV-BIZ2` | binary | `.b2z` geometry, `.bmz` materials |

The endings `.viz` and `.biz` are the general names. The specification describes version 2. It says that it replaces older files, but not how those looked.

## Versions and variants

A module for AVS/Express from 1999 writes text files with the same first line under the name VGF, which it calls "dVision ASCII file format". They give version 2:08 and metres as the unit, and put the meshes of an object into `GEOGROUP` sections. The specification does not have that word.

## What opens it

| Program | What it does |
|---|---|
| Write VGF | module by Ian Curington for AVS/Express, with source code. It only writes. |

No program that reads these files was found.

## Documentation

- [Division: dVS File Specifications, version 2.1, first edition, revision 8](http://www.martinreddy.net/gfx/3d/VIZ.spec)
- [AVS/Express community modules: writer of VGF files](https://github.com/avs/express-community/blob/c699a68330d3b678b7e6bcea823e0891b874049c/xp_comm_proj/wr_vgf/wr_vgf.cxx)

No second description was found.

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The [page of free downloads](http://web.archive.org/web/20020621231554/http://www.division.com:80/community/free_downloads.htm) of division.com, saved in June 2002, offers no program of Division itself.

## Related formats

- [Division VTX texture](../d/division-vtx.md): the textures
- [Division MAZ scene](../d/division-maz.md): the scenes that use these objects

## Technical specification

A file describes one object. The axes are right-handed, with y up. Corners of front faces run counter-clockwise. The unit is the inch or the millimetre, times a scale.

**VIZ.** Each section is a word, settings in round brackets, and contents in curly brackets:

```
HEADER (VERSION=02:01; UNIT=INCH; SCALE=12.0; FILETYPE=GEOMETRY) { }
MATERIAL (NAME=red; SCOPE=LOCAL) { DIFFUSE {1.0,0.0,0.0} }
OBJECT (F_MATERIAL=red; VERTEX=NORMALS) {
  PATCH { TRISTRIP { {x,y,z,nx,ny,nz} … } }
}
```

| Section | Contents |
|---|---|
| `TEXTURE` | `MAP` with a file name, filters, how the texture repeats |
| `RAMP` | two colours; a grey texture is spread between them |
| `MATERIAL` | `AMBIENT`, `DIFFUSE`, `SPECULAR` (with power), `EMISSIVE`, `OPACITY`, `TEXTURE`, `ENVIRONMENT`, `RAMP` |
| `OBJECT` | patches, or `LOD` sections with patches for a range of distances |
| `PATCH` | `TRISTRIP`, `POLYSTRIP` (a fan), `POLYGON`, `PMESH` (points and lists of their numbers, from 0), `SPHERELIST`, `LINE`, `TEXT` |

Settings of an object or patch: material for the front and back, drawing plane, wires or filled, and `VERTEX`, which says what a point has: normals, colour or brightness with opacity, texture coordinates in two or three dimensions. Remarks are as in C++. Unknown sections can be skipped by counting brackets.

**BIZ** is little-endian. After the eight letters come blocks. A block starts with a 16-bit tag and a length without this start:

| Bits 15, 14 of the tag | Size of the length |
|---|---|
| 0, 0 | 1 byte |
| 0, 1 | 2 bytes |
| 1, 0 | 4 bytes |

Bit 13 is set for a block with a setting. It must stand at the start of the section that it belongs to. The low 12 bits are the kind:

| Kind | Section |
|---|---|
| `003` | header, with settings `2002` version, `2003` date, `2004` time, `2005` scale, `2006` precision, `2007` kind of file, `2009` unit |
| `005` | end of the data for a renderer |
| `010` | texture |
| `020` | material: `023` ambient, `024` diffuse, `025` specular, `026` emissive, `027` opacity, `021` texture |
| `030` | ramp |
| `040` `041` `042` | object, level of detail, patch |
| `043` `044` `045` | polygon, strip of triangles, fan |
| `046` `047` `04D` | mesh, list of triangles, list of polygons with any number of corners |
| `048` `04A` `04B` | spheres, line, text |
| `080` to `09F` | points |

The low bits of a list of points say what each has after x, y and z: 1 normal, 2 colour, 4 brightness, 8 two texture coordinates, 16 three. Numbers of points are 32 bits long. Floats have 32 bits, or 64 if the header says so.

## Open questions and notes

- The settings `2002` to `2009` have their kind in the low 12 bits too, so kind `003` with bit 13 set is the date, and without it the header.
- Section 2.5 of the text prints the mark of a VIZ file as "DIV- VIZ2". The space looks like a fault of the conversion to text, as BIZ and VTX have none.
- The text says once that anything with the name PAZ describes an object. What PAZ files are isn't explained. PAZ is also the name of Division's renderer.
- About the third axis the text says that "the z-axis -ve points into the viewer". With right-handed axes and y up, that can only mean: away from the person who looks.
- The title page says December 1993, but the list of revisions ends in November 1994.

## Sources

- [Division: dVS File Specifications, version 2.1, first edition, revision 8](http://www.martinreddy.net/gfx/3d/VIZ.spec)
- [AVS/Express community modules: writer of VGF files](https://github.com/avs/express-community/blob/c699a68330d3b678b7e6bcea823e0891b874049c/xp_comm_proj/wr_vgf/wr_vgf.cxx)
- [Free downloads at division.com, June 2002](http://web.archive.org/web/20020621231554/http://www.division.com:80/community/free_downloads.htm)
