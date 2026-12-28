---
id: radiosgl-model
name: "RadiosGL model (MDL, RGL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdl", "rgl"]
mime_types: []
platforms: ["Unix", "Classic Mac OS", "Windows"]
developers: ["Jason Rohrer"]
first_released: "<=2001"
date_basis: "sourced limit: [page of the program](https://web.archive.org/web/20070101192510/http://hcsoftware.sourceforge.net/RadiosGL/RadiosGL.html); its manual pages have archived copies of February 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# RadiosGL model (MDL, RGL)

Scenes for RadiosGL, a free program that works out how light spreads between dull surfaces, and shows the result with OpenGL. An `.mdl` file is the scene that goes in, an `.rgl` file the finished scene with a lit texture for each triangle.

## How to recognise it

No mark. `.mdl` is text that begins with the number of triangles. `.rgl` is binary and also begins with that number, high byte first.

## Versions and variants

- `.mdl`: scene, text
- `.rgl`: lit scene, binary

## What opens it

| Program | What it does |
|---|---|
| [RadiosGL](https://web.archive.org/web/20070101192510/http://hcsoftware.sourceforge.net/RadiosGL/RadiosGL.html) (open source) | reads `.mdl` and writes `.rgl`; RadiosGLView shows `.rgl`; small programs with it convert between VRML and `.mdl` |
| [3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) (closed) | lists both |

## Documentation

- [MDL](https://web.archive.org/web/20070101192510/http://hcsoftware.sourceforge.net/RadiosGL/doc/mdl.html): the maker's description
- [RGL](https://web.archive.org/web/20070101192510/http://hcsoftware.sourceforge.net/RadiosGL/doc/rgl.html): the maker's description

## Samples

- [Sample `.mdl` scenes](https://web.archive.org/web/20070125184640/http://hcsoftware.sourceforge.net:80/RadiosGL/downloads/sampleMDL.zip)
- [Gallery of `.rgl` scenes](https://web.archive.org/web/20070104201529/http://hcsoftware.sourceforge.net:80/RadiosGL/downloads/scenes/gallery.zip)

## Original software

Version 1.0, with source code. None of the files was opened for this page.
- [RadiosGL for Windows](https://web.archive.org/web/20010615163458/http://hcsoftware.sourceforge.net:80/RadiosGL/downloads/RadiosGL.zip)
- [RadiosGL for Unix](https://web.archive.org/web/20010615163549/http://hcsoftware.sourceforge.net:80/RadiosGL/downloads/RadiosGL.tar.gz)
- [RadiosGL for Macintosh](https://web.archive.org/web/20010615074640/http://hcsoftware.sourceforge.net:80/RadiosGL/downloads/RadiosGL.sit)
- [RadiosGLView for Windows](https://web.archive.org/web/20010615163353/http://hcsoftware.sourceforge.net:80/RadiosGL/downloads/RadiosGLView.zip)
- [RadiosGLView for Macintosh](https://web.archive.org/web/20010615163427/http://hcsoftware.sourceforge.net:80/RadiosGL/downloads/RadiosGLView.sit)

## Related formats

- [Radiosity file of IOSuite (RADIO)](../r/radio-iosuite.md): another format of radiosity scenes

## Technical specification

MDL: after the number of triangles come 15 numbers for each: three corners (x, y, z), the share of red, green and blue light that the surface throws back, and the red, green and blue light that it gives off. A triangle whose corners run clockwise for the viewer faces the viewer. Spaces and line ends may stand anywhere between numbers.

RGL: all numbers are 4 bytes, high byte first. After the number of triangles, each has

| Size | Meaning |
|---|---|
| 36 | three corners, x, y, z, floating point |
| 8 | width and height of its texture |
| 24 | the places of the three corners in the texture, two whole numbers each |
| width × height × 3 | pixels: red, green, blue, 1 byte each |

## Open questions and notes

None recorded yet.

## Sources

- [MDL](https://web.archive.org/web/20070101192510/http://hcsoftware.sourceforge.net/RadiosGL/doc/mdl.html)
- [RGL](https://web.archive.org/web/20070101192510/http://hcsoftware.sourceforge.net/RadiosGL/doc/rgl.html)
