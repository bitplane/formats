---
id: superscape-vrt
name: "Superscape VRT files"
also_known_as: ["Superscape world", "SVR", "XVR", "Superscape Visual Clip Art"]
kinds: ["3D model or scene", "vector", "raster", "font"]
extensions: ["vrt", "vca", "svr", "xvr", "shp", "wld", "spr", "fnt", "pal"]
mime_types: []
platforms: ["Windows"]
developers: ["Superscape", "New Dimension International"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the VRT 5.60 disc and the 5.71 SDK"
registry_ids:
  just_solve: ""
  pronom: ["fmt/734"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "MIME type"]
---

# Superscape VRT files

The files of Superscape VRT, a program for building 3D worlds that a visitor can walk through. A `.vrt` file holds a whole world. Parts of it can be kept in files of their own: shapes, pictures, fonts and colours. The maker's manual describes them, apart from the packing of `.svr` and `.xvr`.

## How to recognise it

Most of these files begin with the text `SuperScape (c) New Dimension International Ltd.`, then a zero byte and a short description, such as `VRT file`, `Image file` or `Font file`. The four letters at offset 244 give the kind.

Backdrops don't have this header. The packed `.svr` files begin differently: `53 56 52 08 00 00 00 01 EC` (`SVR` and six more bytes), by PRONOM. A `.vca` file also has the text `.VCA revision ` at offset 69 in TrID's samples.

## Versions and variants

| Ending | What it holds | Letters at 244 |
|---|---|---|
| `.vrt` | a whole world | `.VRT` |
| `.svr`, `.xvr` | a whole world, packed for the web; the viewer unpacks it to a `.vrt` in memory | |
| `.vca` | Visual Clip Art: ready objects for a world; TrID shows that the header calls it a VRT file | |
| `.wld` | the objects of a world, without their shapes | `WRLD` |
| `.shp` | shapes | `SHAP` |
| `.spr` | pictures | `SPRT` |
| `.fnt` | bitmap fonts | `FONT` |
| `.pal` | colours | `PALT` |

The header has a field for the program version, for instance 5.50.

## What opens it

| Program | What it does |
|---|---|
| Superscape VRT, Do 3D | make and edit the worlds |
| Viscape, Viscape SVR | show them, on their own or in a web page |

## Documentation

- [VRT for Windows, reference manual 5.71](https://archive.org/details/sdk571), 1998: chapter 7, "Data structures", from page 217, describes the header and every kind of file
- TrID: [VCA](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/vca-do3d.trid.xml), [VRT](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/vrt-ss.trid.xml), [images](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/spr-ss.trid.xml) and [fonts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-ss.trid.xml)
- [PRONOM fmt/734](https://www.nationalarchives.gov.uk/PRONOM/fmt/734): `.svr`

## Samples

- [Files from two LEGO Creator games](https://archive.org/details/creator-2000)

## Original software

- [Superscape VRT 5.60](https://archive.org/details/superscape-vrt-v560) (Windows, 1998): the full program. It looks for a hardware key when it starts.
- [Superscape Do 3D, evaluation copy 5.10](https://archive.org/details/superscape-do3d-evaluation-version-5.10) (Windows, March 1998), with the viewer Viscape 5.11
- [Viscape SVR](https://archive.org/details/VISCAPESVR) (Windows): the viewer for web pages

## Related formats

- [VRML](../v/vrml.md): the open format for 3D worlds of the same years

## Technical specification

From the SDK manual. Numbers are little-endian.

**Header, 256 bytes**

| Offset | Size | Contents |
|---|---|---|
| 0 | 200 | copyright text, `00`, short description, `00 1A` |
| 200 | 40 | zeros |
| 240 | 4 | where the list of symbols is, or 0 |
| 244 | 4 | kind of file |
| 248 | 2 | machine; 0 is a PC |
| 250 | 4 | how many times the file was saved |
| 254 | 1 | main version |
| 255 | 1 | second part of the version |

**Worlds and shapes** are lists of chunks. A chunk begins with its kind and its length, 2 bytes each; the length counts these 4 bytes too. The same number of a kind means different things in different files: 0 is an object's main chunk in a world and the points in a shape. `FFFF` ends an object or a shape. One more `FFFF` ends the list of shapes.

- A world lists its objects. The first chunk of each has its number, place, size, shape and layer, and where its children and neighbours are.
- A shape has a chunk of points, one of lines and one of facets. The first eight points are the corners of the box around it, and are not stored. Other points are given in 1/16384 of the size, or as a place between two earlier points.
- A line is a pair of points. A facet is a list of lines. If the top bit of a line's number is set, the line runs backwards. The lines of a facet go anti-clockwise, seen from the front.

**Pictures**

| Part | Contents |
|---|---|
| 2 bytes | number of pictures |
| for each: 2 bytes | width; bit 14: a hot spot follows the pixels |
| 2 bytes | height; bit 15: the picture has its own 768 bytes of colours, after the pixels |
| 4 bytes | where the pixels are, from the start of the file |

Each pixel is one byte.

**Fonts.** For each font: number, length, width and height, 2 bytes each, then the letters. All letters have the same size. A row is filled up to full bytes, and the high bit is on the left. `FFFF` ends the file.

**Colours.** A chunk with 256 entries of red, green and blue, one byte each. The first 16 belong to the program. Colour 0 is see-through.

## Open questions and notes

- The manual gives the kinds of chunks by name. Apart from 0, their numbers were not found in the part that was read.

## Sources

- [VRT for Windows, reference manual 5.71](https://archive.org/details/sdk571)
- [VCA](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/vca-do3d.trid.xml)
- [VRT](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/vrt-ss.trid.xml)
- [images](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/spr-ss.trid.xml)
- [fonts](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-ss.trid.xml)
- [PRONOM fmt/734](https://www.nationalarchives.gov.uk/PRONOM/fmt/734)
