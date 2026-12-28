---
id: dive-vr
name: "DIVE world or object (VR)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["vr"]
mime_types: []
platforms: ["SGI IRIX", "HP-UX", "Solaris", "Linux", "Windows"]
developers: ["Swedish Institute of Computer Science (SICS)"]
first_released: "<=1994"
date_basis: "sourced limit: the manual names its own first edition, for DIVE 2.2, of February 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# DIVE world or object (VR)

Worlds and objects of DIVE, the Distributed Interactive Virtual Environment, in which several people met in one 3D world over the internet. The files are plain text. A world file describes a whole world, an object file only the things in it.

## How to recognise it

It is a text file without a signature. A world begins with the word `world`, a name in quotation marks and a brace; objects begin with `object {`. Lines of the C preprocessor, such as `#include`, can stand before that.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.vr` | loads and saves | shapes | in the list of 2014, no entry in the history |

DIVE 3.2 changed the language. Most of the older form of DIVE 2.2 is still read, but some of its constructs were removed.

## What opens it

| Program | What it does |
|---|---|
| DIVE (SGI, HP, Sun, Linux and Windows NT, closed) | the program itself |
| 3D Object Converter (Windows, closed) | reads and writes it, by its list |

## Documentation

The makers described the whole format:

- [DIVE Files Description, for DIVE version 3.3x](http://web.archive.org/web/19991010124841/http://www.sics.se:80/dive/manual/dive_file_format/dive_file_format.html), archived copy: the specification, on some 60 linked pages
- [Manual for DIVE 3.2](http://web.archive.org/web/19990428230638/http://www.sics.se:80/dive/manual/manual.html), archived copy
- [Distributed Interactive Virtual Environment](https://www.ercim.eu/publication/Ercim_News/enw31/fahlen2.html), ERCIM News, October 1997
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)
- [The list of September 2014](http://web.archive.org/web/20140924112648/http://3doc.i3dconverter.com:80/formats-f.html), archived copy

## Samples

None recorded yet.

## Original software

- [DIVE binaries](https://archive.org/details/dive-binaries), archive.org: versions 3.3x5 and 3.3x6 for SGI and Windows, with a package of data

It was not opened for this page.

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): a simpler text format of the time

## Technical specification

A file goes through a C preprocessor first, so comments, `#include`, `#define` and conditions work as in C.

Then comes an optional world, followed by any number of objects:

```
world "my_world" { ... }
object { ... }
```

| Part of a world | Meaning |
|---|---|
| `start v` x y z | where a visitor enters |
| `info` | a text on the world |
| `background` r g b | colour of the background |
| `fog` | strength of the fog, 0 to 1 |
| `terrain` | address of a terrain file |
| `color`, `ambient`, `position` | the light of the world |
| `near_clip`, `far_clip` | nearest and farthest distance drawn |

An object can have a name, material, texture, flags, a place in space, properties, methods (Tcl scripts), lights, levels of detail and further objects inside it, which come last. Its shapes stand in `view { ... }`: lines, boxes, polygons, grids, spheres, ellipses, cylinders, points and text. A polygon with four corners:

```
view {
N_POLY 4
v 0 0 0
v 10 0 0
v 10 5 0
v 0 5 0
}
```

The same description covers header files (`.vh`), data files (`.data`) and fonts (`.fnt`, characters drawn with lines). It calls the terrain files almost undocumented.

## Open questions and notes

The first version of DIVE appeared in 1991. The chapter that was to give the whole grammar says only that it is not written yet.

Not every page of the description was read. The name was searched for by itself on archive.org and the web on 28 December 2026.

## Sources

- [DIVE Files Description, for DIVE version 3.3x](http://web.archive.org/web/19991010124841/http://www.sics.se:80/dive/manual/dive_file_format/dive_file_format.html)
- [Manual for DIVE 3.2](http://web.archive.org/web/19990428230638/http://www.sics.se:80/dive/manual/manual.html)
- [Distributed Interactive Virtual Environment](https://www.ercim.eu/publication/Ercim_News/enw31/fahlen2.html)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
- [The list of September 2014](http://web.archive.org/web/20140924112648/http://3doc.i3dconverter.com:80/formats-f.html)
