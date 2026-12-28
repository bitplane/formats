---
id: freesurfer-surface
name: "FreeSurfer surface, curvature and paint files"
also_known_as: ["FreeSurfer triangle surface", "FreeSurfer quadrangle surface", "FreeSurfer patch", "curv file", "w file"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["asc"]
mime_types: []
platforms: ["Linux", "macOS"]
developers: ["Martinos Center for Biomedical Imaging"]
first_released: "<=2003"
date_basis: "sourced limit: Graham Wideman's description of the files was begun in January 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# FreeSurfer surface, curvature and paint files

FreeSurfer is a set of programs that rebuilds the surface of the human brain from magnetic resonance pictures. It keeps each surface of each half of the brain in a file of its own, and the values that belong to the points of a surface (curvature, thickness, results of a study, names of areas) in further files. The files usually have no ending in the ordinary sense: the name says which half and which surface it is, for example `lh.white`, `rh.pial` or `lh.inflated`.

## How to recognise it

The binary surface files start with three bytes that act as a mark:

| Bytes | Kind of file |
|---|---|
| `FF FF FE` | triangle surface |
| `FF FF FF` | quadrangle surface; also the newer curvature file |
| `FF FF FD` | "new" quadrangle surface |

The first kind goes on with a line of text, `created by` and the name of a user and a date. A text file starts with `#!ascii version of`.

A curvature file and a quadrangle surface start with the same three bytes, so a program has to know from the name which of the two it has.

## Versions and variants

| File | Contents |
|---|---|
| Triangle surface | points and triangles; the usual form |
| Quadrangle surface | points as 16-bit numbers in hundredths, and quadrangles |
| New quadrangle surface | the same with floating point numbers |
| Text surface (`.asc`) | points and triangles as text |
| Patch, binary or text | a cut-out part of a surface, for example a flattened one |
| Curvature (`curv`, `thickness`, `sulc` …) | one value for each point |
| Paint file (`.w`) | values for some of the points |
| Annotation (`.annot`) | an area for each point, and a table of colours |

## What opens it

| Program | What it does |
|---|---|
| FreeSurfer | reads and writes all of them |
| nibabel | Python library: reads triangle and quadrangle surfaces, curvature and annotation files; writes triangle surfaces, curvature and annotation files |
| BrainNet Viewer | reads the binary surfaces |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graham Wideman, "FreeSurfer: Surface File Formats"](http://www.grahamwideman.com/gw/brain/fs/surfacefileformats.htm), 2003 to 2005: description made by reading the programs
- [Surface input and output in FreeSurfer](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/mrisurf_io.cpp)
- [FreeSurfer reader of nibabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/freesurfer/io.py)

FreeSurfer has a page on its [file formats](https://surfer.nmr.mgh.harvard.edu/fswiki/FileFormats); it was not opened for this page.

## Samples

None recorded yet.

## Original software

- [FreeSurfer, downloads](https://surfer.nmr.mgh.harvard.edu/fswiki/rel7downloads): the makers' own page: 8.2.0, 8.1.0 and older versions for Linux and macOS; the program is open source

## Related formats

- [FreeSurfer MGH / MGZ](../f/freesurfer-mgh-mgz.md), [FreeSurfer COR volume](../f/freesurfer-cor.md) and [FreeSurfer bshort and bfloat volume](../f/freesurfer-bshort-bfloat.md): the volumes of the same programs
- [GIFTI surface](../g/gifti.md): the later exchange format for such surfaces
- [BrainNet Viewer surface, node and edge files](../b/brainnet-viewer-nv.md), [BrainVoyager surface (SRF)](../b/brainvoyager-srf.md): surfaces of other brain programs

## Technical specification

All binary numbers have the high byte first. Points and faces are numbered from 0. The coordinates are in the order right, anterior, superior. A "3-byte number" below is an integer of three bytes, high byte first.

### Triangle surface

- the mark `FF FF FE`
- a text, ended by two line feeds one after the other
- 32-bit number of points, 32-bit number of triangles
- for each point three 32-bit floating point numbers
- for each triangle three 32-bit point numbers
- in newer files further pieces, each with a 32-bit number that says what it is

nibabel knows one of these pieces, the geometry of the volume from which the surface was made. It starts with the number 20, or with the three numbers 2, 0, 20. After it come lines of text of the form `key = value` for `valid`, `filename`, `volume`, `voxelsize`, `xras`, `yras`, `zras` and `cras`. FreeSurfer's own program knows several more, such as the command lines with which the file was made.

### Quadrangle surface

- the mark `FF FF FF` or `FF FF FD`
- 3-byte number of points, 3-byte number of quadrangles
- for each point three coordinates: 16-bit integers in hundredths of the unit after `FF FF FF`, 32-bit floating point numbers after `FF FF FD`
- for each quadrangle four 3-byte point numbers

nibabel cuts a quadrangle with the corners 0, 1, 2, 3 into two triangles. If the first point number is even it takes 0, 1, 3 and 2, 3, 1; if it is odd, 0, 1, 2 and 0, 2, 3.

### Text surface

```
#!ascii version of lh.white
points triangles
x y z flag
...
a b c flag
...
```

### Patch

The binary patch starts with the 32-bit number −1 and the 32-bit number of points. Each point has a 32-bit number and three floating point numbers. The first number is the number of the point in the whole surface plus 1; it is negative if the point lies on the border of the patch. The triangles are not in the file: they come from the whole surface.

The text patch has a comment line and a line with the numbers of points and faces. Each point has two lines, one with its number (again plus 1, and negative on the border) and `vno=` with the plain number, and one with the coordinates. Each face also has two lines, its number and its three points.

### Curvature

The newer file has the mark `FF FF FF`, then three 32-bit numbers: points, faces and values per point (always 1), then a 32-bit floating point number for each point. The older file has no mark: a 3-byte number of points, a 3-byte number of faces, and a 16-bit integer in hundredths for each point.

### Paint file

A 16-bit number (0), a 3-byte number of entries, and for each entry a 3-byte point number and a 32-bit floating point value.

### Annotation

All fields are 32-bit integers. First the number of points, and for each a pair of point number and colour value. The colour value is red + 256 × green + 65536 × blue. If a colour table follows, a 1 comes next. The table has an older form that starts with the number of entries, and a newer one that starts with a negative version number, −2. A point belongs to the table entry with the same colour.

## Open questions and notes

- Surfaces without any mark, older than the ones above, can still be read by FreeSurfer; they were not looked at here.

## Sources

- [Graham Wideman, "FreeSurfer: Surface File Formats"](http://www.grahamwideman.com/gw/brain/fs/surfacefileformats.htm)
- [Surface input and output in FreeSurfer](https://github.com/freesurfer/freesurfer/blob/e2a4cbec7c647f5775030b377be6ad05308b4af4/utils/mrisurf_io.cpp)
- [FreeSurfer reader of nibabel](https://github.com/nipy/nibabel/blob/069730f16edc2f77331bb759983d34ae5a253002/nibabel/freesurfer/io.py)
- [file formats](https://surfer.nmr.mgh.harvard.edu/fswiki/FileFormats)
