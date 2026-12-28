---
id: openctm
name: "OpenCTM compressed triangle mesh"
also_known_as: ["CTM", "Open Compressed Triangle Mesh", "OCTM"]
kinds: ["3D model or scene"]
extensions: ["ctm"]
mime_types: []
platforms: []
developers: ["Marcus Geelnard"]
first_released: "<=2009"
date_basis: "sourced limit: the first year in the copyright line of the specification"
registry_ids:
  just_solve: "OpenCTM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# OpenCTM compressed triangle mesh

A compact file for one triangle mesh with normals, texture coordinates and further values for each point, such as colours. It was made together with a free library and tools. The data can be stored plainly or packed without loss or with a chosen precision.

## How to recognise it

The first four letters are `OCTM`. The next number is the version, 5 in the published specification.

## Versions and variants

| Method | Meaning |
|---|---|
| `RAW`, 0 | no compression |
| `MG1`, 0 | packed without loss |
| `MG2`, 0 | rounded to a chosen precision, then packed |

## What opens it

| Program | What it does |
|---|---|
| OpenCTM library and tools | viewer and converter by the format's author |
| js-openctm | reads the files in a web browser |
| JOpenCTM and OpenCTM-CSharp | versions for Java and C# |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification of the format](https://github.com/Danny02/OpenCTM/blob/9021bc220f47693005699c1a69e7b404c0f39677/doc/FormatSpecification.tex) by its author, for version 5
- An independent port to JavaScript: [`ctm.js`](https://github.com/jcmellado/js-openctm/blob/6fdf13eab564ca3740203f2fb72293c419d6196a/src/ctm.js) and its [description](https://github.com/jcmellado/js-openctm/blob/6fdf13eab564ca3740203f2fb72293c419d6196a/README.md)
- Overview: [OpenCTM](http://fileformats.archiveteam.org/wiki/OpenCTM) at Just Solve

## Samples

- [js-openctm, `male02.ctm`](https://github.com/jcmellado/js-openctm/blob/6fdf13eab564ca3740203f2fb72293c419d6196a/samples/demo/male02.ctm): the file of its demo

## Original software

- [OpenCTM 1.0.3](https://sourceforge.net/projects/openctm/files/OpenCTM-1.0.3/): installer for Windows and the source
- [OpenCTM 1.0.2](https://sourceforge.net/projects/openctm/files/OpenCTM-1.0.2/)

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Whole numbers and floating-point numbers have 4 bytes. A string is a length and the text, without a closing zero.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark `OCTM` |
| 4 | 4 | version, 5 |
| 8 | 4 | method as three letters and a zero byte |
| 12 | 4 | number of points |
| 16 | 4 | number of triangles |
| 20 | 4 | number of sets of texture coordinates |
| 24 | 4 | number of sets of other values |
| 28 | 4 | flags: 1 = normals are present |
| 32 | string | comment |

Blocks follow in a fixed order. Each starts with four letters:

| Letters | Content |
|---|---|
| `MG2H` | only with MG2: precision of points and of normals, lowest and highest corner of the box, number of cells in x, y and z |
| `INDX` | three point numbers for each triangle, counted from 0 |
| `VERT` | x, y, z of each point |
| `GIDX` | only with MG2: cell of each point |
| `NORM` | x, y, z of each normal, if the flag is set |
| `TEXC` | name, name of the picture file, then u and v for each point |
| `ATTR` | name, then four floating-point numbers for each point |

With RAW and MG1 the triangles come first; with MG2 the order is `MG2H`, `VERT`, `GIDX`, `INDX` and then the rest.

**Packed arrays.** The first number is the length of the packed data, then come 5 bytes of settings and the data of the LZMA method. The length after unpacking is not stored; it follows from the counts. Before packing, the bytes were sorted: first the highest byte of every number, then the next, down to the lowest. In most arrays the numbers were also sorted by component, first all x, then all y, then all z. MG1 does not do that with the points.

**Triangles in MG1 and MG2.** The numbers are stored as differences. The first corner counts from the first corner of the triangle before. The second counts from the second corner of the triangle before if both first corners are equal, otherwise from the first corner of its own triangle. The third counts from the first corner of its own triangle.

**Points in MG2.** A box is divided into cells. The cell number is x + cells in x × (y + cells in y × z), stored as the difference from the point before. A coordinate is a whole number times the precision plus the lower edge of the cell. The x value is a difference from the point before if both lie in the same cell.

**Texture coordinates and other values in MG2.** A precision (floating point) stands before the packed data. The values are differences from the point before, times the precision. The lowest bit of the stored number is the sign.

**Normals in MG2.** A normal is stored as a length and two angles relative to a smooth normal, which the reader works out from the triangles. The specification leaves this part open and points to the library's code; the JavaScript port contains it too.

## Open questions and notes

- The specification does not say in words that the highest byte comes first when bytes are sorted; its formula names the four bytes a, b, c, d only. The order given here is that of the JavaScript port.

## Sources

- [Specification of the format](https://github.com/Danny02/OpenCTM/blob/9021bc220f47693005699c1a69e7b404c0f39677/doc/FormatSpecification.tex)
- [`ctm.js`](https://github.com/jcmellado/js-openctm/blob/6fdf13eab564ca3740203f2fb72293c419d6196a/src/ctm.js)
- [description](https://github.com/jcmellado/js-openctm/blob/6fdf13eab564ca3740203f2fb72293c419d6196a/README.md)
- [OpenCTM](http://fileformats.archiveteam.org/wiki/OpenCTM)
