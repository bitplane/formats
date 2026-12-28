---
id: hoops-metafile
name: "HOOPS Metafile"
also_known_as: ["HMF"]
kinds: ["3D model or scene"]
extensions: ["hmf"]
mime_types: []
platforms: []
developers: ["Tech Soft 3D"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "documentation", "second reader"]
---

# HOOPS Metafile

A 3D scene from the HOOPS graphics library, written as text. It lists the tree of segments that a program has built, with their colours, matrices and surfaces. The library's own documentation says that it is mainly used for finding errors.

## How to recognise it

A text file whose first line begins with `;; HMF V` and a version number, for example:

```
;; HMF V1.25 TEXT
;; (Windows x64)  HOOPS 26.10-1
```

## Versions and variants

- `V1.25` was the version in the files that were read, written by HOOPS 26.10
- The word `TEXT` in the first line suggests that there is or was another form; nothing about one was found

## What opens it

| Program | What it does |
|---|---|
| [HOOPS Visualize 3DF](https://docs.techsoft3d.com/hoops/visualize-3df/api_ref/mvo/classHIOUtilityHMF.html) | commercial programming library by Tech Soft 3D, reads and writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [HIOUtilityHMF](https://docs.techsoft3d.com/hoops/visualize-3df/api_ref/mvo/classHIOUtilityHMF.html), the class for these files in the documentation of the library. It doesn't describe the text itself
- No description of the commands was found. The layout below was read from one example file

## Samples

- [DX200-2-R01-3DInRange_P.hmf](https://github.com/Robot-Berkovich/Motosim-cell/blob/0aeecfd77aa35730db2690b1ef8419e72281618a/models/DX200-2-R01-3DInRange_P.hmf), a surface in the model folder of a robot simulation, with others in the same folder
- [notes.hmf](https://github.com/Robot-Berkovich/Motosim-cell/blob/0aeecfd77aa35730db2690b1ef8419e72281618a/models/notes.hmf), with nothing but the two lines above

## Original software

Programs built on the HOOPS library.

## Related formats

- [Wavefront OBJ](../w/wavefront-obj.md), another text format with a list of points and a list of faces
- [HOOPS Stream File (HSF)](../h/hoops-stream-file.md): the later format of the same library

## Technical specification

A line that begins with `;;` is a comment. Everything else is lists in round brackets, each with a command and its values. Line breaks can stand between any two values.

```
(Segment "1" (
  (Segment "" (
    (Color_By_Value "Geometry" "RGB" 1 1 0)
    (Modelling_Matrix ((1 0 0 0) (0 1 0 0) (0 0 1 0) (0 0 0 1)))
    (Shell (points) (faces))))))
```

| Command | Values in the example |
|---|---|
| `Segment` | name (may be empty), then a list of the commands and further segments in it |
| `Color_By_Value` | what is coloured, the colour system, three values, apparently from 0 to 1 |
| `Modelling_Matrix` | four rows of four numbers |
| `Shell` | a list of points `(x y z)`, then a list of faces without inner brackets: number of corners, then as many point numbers |

Point numbers count from 0. The example has 2831 points and 5040 faces, all of them triangles.

The library has many more commands than these four; which of them can stand in a file, and how, was not found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- First line: [TrID](https://mark0.net/soft-trid-deflist-h.html)
- [HIOUtilityHMF](https://docs.techsoft3d.com/hoops/visualize-3df/api_ref/mvo/classHIOUtilityHMF.html)
