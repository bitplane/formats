---
id: indexed-face-set-ifs
name: "Indexed Face Set (IFS)"
also_known_as: ["Brown Mesh Set format"]
kinds: ["3D model or scene"]
extensions: ["ifs"]
mime_types: []
platforms: ["Linux", "Windows", "Unix"]
developers: []
first_released: "<=2009"
date_basis: "sourced limit: the manual of the Python Computer Graphics Kit, copyright 2009, describes its reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "original software", "developer", "date"]
---

# Indexed Face Set (IFS)

A simple binary file for a 3D shape made of triangles. The Brown Mesh Set, a collection of models for research, is kept in it.

## How to recognise it

The first four bytes are the length of a text, then comes the text `IFS`. With the usual closing zero byte a file starts with `04 00 00 00 49 46 53 00`.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.ifs` | loads and saves | shapes, texture coordinates | 4.60, March 2011 |

Version 1.0 has corners and triangles. Version 1.1 adds texture coordinates.

## What opens it

| Program | What it does |
|---|---|
| [Point Cloud Library](https://github.com/PointCloudLibrary/pcl) (BSD) | reads and writes it, versions 1.0 and 1.1 |
| [Python Computer Graphics Kit](https://cgkit.sourceforge.net/) | reads it |
| 3D Object Converter (Windows, closed) | reads and writes it, by its list |

## Documentation

No description by the first makers was found. The code of the Point Cloud Library shows the layout.

- [ifs_io.cpp](https://github.com/PointCloudLibrary/pcl/blob/28346b504f8e8aac388d48638fb4bb23cb3d4223/io/src/ifs_io.cpp), Point Cloud Library
- [IFSReader](https://pointclouds.org/documentation/classpcl_1_1_i_f_s_reader.html), its documentation
- [Indexed Face Set (IFS) import](https://cgkit.sourceforge.net/doc2/ifsimport.html), Python Computer Graphics Kit
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Brown Mesh". No site of the maker is known.

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): a text format for the same shapes

## Technical specification

Texts are stored as a 32-bit length and the letters, normally with a zero byte at the end that is counted. All numbers are stored low byte first.

| Part | Contents |
|---|---|
| start | the text `IFS`, the version as a 32-bit float (1.0 or 1.1), the name of the model as a text |
| corners | the text `VERTICES`, their number, then x, y, z as 32-bit floats |
| triangles | the text `TRIANGLES`, their number, then three 32-bit numbers of corners for each |

## Open questions and notes

Pages about fractals use `.ifs` for quite another thing, the iterated function system.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [ifs_io.cpp](https://github.com/PointCloudLibrary/pcl/blob/28346b504f8e8aac388d48638fb4bb23cb3d4223/io/src/ifs_io.cpp)
- [IFSReader](https://pointclouds.org/documentation/classpcl_1_1_i_f_s_reader.html)
- [Indexed Face Set (IFS) import](https://cgkit.sourceforge.net/doc2/ifsimport.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
