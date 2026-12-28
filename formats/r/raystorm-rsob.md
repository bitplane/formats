---
id: raystorm-rsob
name: "RayStorm object"
also_known_as: ["RSOB", "RayStorm Object File Format"]
kinds: ["3D model or scene"]
extensions: ["rob"]
mime_types: []
platforms: ["Amiga", "Windows"]
developers: []
first_released: "<=1997"
date_basis: "sourced limit: RayStorm 2.01, December 1997"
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

# RayStorm object

3D objects of RayStorm, a ray tracer for the Amiga that was later also made for Windows. The source of the program has been published.

## How to recognise it

An IFF file. It starts with `FORM` and a 32-bit size, and has `RSOB` at offset 8.

## Versions and variants

RayStorm has two more kinds of input:

| File | Content |
|---|---|
| `.ray` | script in ARexx that describes a scene |
| RAW | text: the name of a section, then lines of 9 numbers for one triangle each |

## What opens it

| Program | What it does |
|---|---|
| RayStorm (Amiga, Windows, open source) | the program itself |
| 3D Object Converter (Windows, closed) | reads it, by its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of RayStorm](https://raw.githubusercontent.com/Kalamatee/RayStorm/1adb8f50478f795973aa51dcceb02682d671b41d/srcAmiga/docs/raystorm.html)
- [Reader of the format](https://raw.githubusercontent.com/Kalamatee/RayStorm/1adb8f50478f795973aa51dcceb02682d671b41d/src/modules/rsob/rsob.cpp)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

- [Examples of RayStorm](https://aminet.net/package/gfx/3d/raystorm_exam) at Aminet. They were not opened, so it is not known whether objects of this kind are among them

## Original software

- [RayStorm 2.01](https://aminet.net/package/gfx/3d/raystorm_020), Amiga, December 1997, a demo that cannot save pictures. It was not opened for this page.
- [RayStorm 2.3](https://aminet.net/package/gfx/3d/raystorm_040), Amiga, May 1999, also such a demo. It was not opened for this page.
- [Source of RayStorm](https://github.com/Kalamatee/RayStorm/tree/1adb8f50478f795973aa51dcceb02682d671b41d), published later

## Related formats

- [TDDD (Turbo Silver and Imagine objects)](../t/turbo-silver-tddd.md): objects of Imagine, which RayStorm reads as well

## Technical specification

Inside are more forms of the same kind:

| Form | Content |
|---|---|
| `SURF`, `SRFS` | surfaces |
| `CAMR` | camera |
| `SPHR`, `BOX`, `CYLR`, `CONE`, `PLAN` | sphere, box, cylinder, cone, plane |
| `CSG` | bodies cut out of or joined with each other |
| `MESH` | triangles |
| `SOR` | body made by turning a line |
| `HIER` | hierarchy |
| `FLAR`, `STAR` | lens flare, stars |

A surface has chunks for its name, flags and colours: `NAME`, `FLGS`, `AMBT`, `DIFU`, `SPEC`, `REFL`, `TRNS` and others. A texture can be a picture (`BRSH`), a texture of Imagine (`ITXT`) or one of RayStorm itself (`RTXT`).

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [RayStorm 2.01](https://aminet.net/package/gfx/3d/raystorm_020) at Aminet, 3 December 1997
- [Manual of RayStorm](https://raw.githubusercontent.com/Kalamatee/RayStorm/1adb8f50478f795973aa51dcceb02682d671b41d/srcAmiga/docs/raystorm.html)
- [Reader of the format](https://raw.githubusercontent.com/Kalamatee/RayStorm/1adb8f50478f795973aa51dcceb02682d671b41d/src/modules/rsob/rsob.cpp)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
