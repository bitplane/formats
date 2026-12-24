---
id: mgf-materials-and-geometry-format
name: "Materials and Geometry Format (MGF)"
also_known_as: ["MGF"]
kinds: ["3D model or scene"]
extensions: ["mgf"]
mime_types: []
platforms: ["Unix"]
developers: ["Greg Ward", "Lawrence Berkeley Laboratory"]
first_released: "1995"
date_basis: "exact: version 1.0 is dated May 1995 in the documentation"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Materials and Geometry Format (MGF)

MGF describes rooms, objects and lamps for lighting calculations. Greg Ward wrote it at Lawrence Berkeley Laboratory, with Rob Shakespeare, Ian Ashdown and Holly Rushmeier. Materials are given in physical units, so that different programs should compute the same light.

## How to recognise it

The file is plain text with one statement per line. Most lines start with a very short word: `v`, `p`, `n`, `c`, `cxy`, `m`, `rd`, `f`, `o`. A `#` starts a comment.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| MGF parser library | C code by the authors of the format, with converters to other formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The MGF home page](https://radsite.lbl.gov/mgf/HOME.html)
- Pages on [the basics](https://radsite.lbl.gov/mgf/mgfhtml/basics.html), [contexts](https://radsite.lbl.gov/mgf/mgfhtml/entcont.html) and [hierarchy](https://radsite.lbl.gov/mgf/mgfhtml/hiercont.html)
- Pages on [transformations](https://radsite.lbl.gov/mgf/mgfhtml/xf.html), [spectra](https://radsite.lbl.gov/mgf/mgfhtml/cspec.html), [faces](https://radsite.lbl.gov/mgf/mgfhtml/f.html) and [cones](https://radsite.lbl.gov/mgf/mgfhtml/cone.html)
- [List of all statements, on Paul Bourke's site](https://paulbourke.net/dataformats/mgf/entref.html)

## Samples

None recorded yet.

## Original software

The [home page](https://radsite.lbl.gov/mgf/HOME.html) offers the parser with its source code.

## Related formats

- [Radiance scene description](../r/radiance-scene.md): the scene format of the same author

## Technical specification

A line holds a word and its values. A `\` at the end continues the line. Coordinates are right-handed, lengths are in metres.

| Word | Values | Meaning |
|---|---|---|
| `#` | any text | comment |
| `o` | name, or nothing | begin or end an object |
| `xf` | transformation, or nothing | begin or end a transformation |
| `i` | file, transformation | read another MGF file here |
| `ies` | file, `-m` factor, transformation | read a file that describes a lamp |
| `c` | name, `=`, template | choose or define a colour |
| `cxy` | x y | colour as CIE chromaticity |
| `cspec` | first and last wavelength, values | colour as a spectrum |
| `cct` | temperature | colour of a black body |
| `cmix` | weight and name, repeated | mix of colours |
| `m` | name, `=`, template | choose or define a material |
| `sides` | 1 or 2 | one-sided or two-sided, 2 if missing |
| `rd`, `td` | part of the light | diffuse reflection, diffuse transmission |
| `rs`, `ts` | part of the light, roughness | specular reflection, specular transmission |
| `ed` | lumens per square metre | light given off |
| `ir` | real and imaginary part | index of refraction, 1 0 if missing |
| `v` | name, `=`, template | choose or define a point |
| `p` | x y z | its position |
| `n` | x y z | its normal |
| `f` | names of points | polygon |
| `sph` | point, radius | sphere |
| `cyl` | point, radius, point | open cylinder |
| `cone` | point, radius, point, radius | open cone |
| `prism` | points, length | polygon pulled out to a solid |
| `ring` | point, inner and outer radius | flat ring; its direction is the normal of the point |
| `torus` | point, inner and outer radius | torus |

**Contexts.** `c`, `m` and `v` choose what the next lines change. With `=` a name is defined anew, from a template if one is given. Without `=` an existing one becomes current again.

**Faces** follow the right-hand rule: seen from the front, the points run counter-clockwise. A hole is cut in by a seam that joins it to the outer edge. A cone or cylinder with negative radii faces inwards.

**Transformations** are written as options: `-t` x y z, `-rx`, `-ry`, `-rz` in degrees, `-s` factor, and `-mx`, `-my`, `-mz` to mirror. They work from left to right. `-a` n repeats what follows n times, and `-i` n applies it n times.

## Open questions and notes

- The documentation is dated as version 1.0, and calls the parser of that time the "second official release, version 1.1". The server also offers a package named 2.0.
- We did not open the source code of the parser, so all of this comes from its authors' documentation.

## Sources

- [The MGF home page](https://radsite.lbl.gov/mgf/HOME.html)
- [the basics](https://radsite.lbl.gov/mgf/mgfhtml/basics.html)
- [contexts](https://radsite.lbl.gov/mgf/mgfhtml/entcont.html)
- [hierarchy](https://radsite.lbl.gov/mgf/mgfhtml/hiercont.html)
- [transformations](https://radsite.lbl.gov/mgf/mgfhtml/xf.html)
- [spectra](https://radsite.lbl.gov/mgf/mgfhtml/cspec.html)
- [faces](https://radsite.lbl.gov/mgf/mgfhtml/f.html)
- [cones](https://radsite.lbl.gov/mgf/mgfhtml/cone.html)
- [List of all statements, on Paul Bourke's site](https://paulbourke.net/dataformats/mgf/entref.html)
