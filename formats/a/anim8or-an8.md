---
id: anim8or-an8
name: "Anim8or project"
also_known_as: ["AN8"]
kinds: ["3D model or scene", "animation"]
extensions: ["an8"]
mime_types: []
platforms: ["Windows"]
developers: ["R. Steven Glanville"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the program's first release"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Anim8or project

Anim8or is a free modelling and animation program for Windows, written by one person. Its project files are plain text: blocks with a name and braces, one inside the other. A file holds objects, figures with bones, movements and whole scenes.

## How to recognise it

The file is text. It normally starts with a `header` block that gives the version and the build of the program:

    header {
      version { "0.85" }
      build { "..." }
    }

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Anim8or | the original program; free, for Windows |
| JeremyAnsel.Media.An8 | library for .NET that reads and writes the files |
| Anim8or Transl8or | converts to COLLADA, with the figures and movements |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The author of the program publishes a description of the format at `https://www.anim8or.com/`. It was not opened for this page, because the site's certificate could not be verified.
- The library [JeremyAnsel.Media.An8](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/README.md), above all [the file](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/An8File.cs), [the mesh](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/An8Mesh.cs), [the face](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/An8Face.cs), [the material's surface](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/An8Surface.cs) and [the way the text is cut up](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/Tokenizer.cs).
- The converter [Anim8or Transl8or](https://github.com/CounterMatter/Anim8orTransl8or/blob/894ad0d58b06dc3cf8d78177c011e42152a64ac7/README.md), with [a class for each block](https://github.com/CounterMatter/Anim8orTransl8or/blob/894ad0d58b06dc3cf8d78177c011e42152a64ac7/Common/An8/V100/ANIM8OR.cs) for version 1.0 and [the reader](https://github.com/CounterMatter/Anim8orTransl8or/blob/894ad0d58b06dc3cf8d78177c011e42152a64ac7/Common/An8/Serializer.cs).

## Samples

None recorded yet.

## Original software

Anim8or is offered free of charge at `https://www.anim8or.com/` (not opened for this page).

## Related formats

Anim8or Transl8or writes [COLLADA](../c/collada.md).

## Technical specification

### Text

A block is a name, an opening brace, its contents and a closing brace. The contents are values and further blocks. Single values are whole numbers, floats and strings in double quotes. Groups of values that belong together, such as the three numbers of a point, stand in round brackets. Comments have the form `/* ... */`.

A string that begins with `L"` can hold any character. A character outside of printable ASCII is written there as a backslash and three or six octal digits: `L"\020254"` is the euro sign.

### Blocks at the outermost level

| Block | Contents |
|---|---|
| `header` | `version` and `build`, both strings |
| `description` | text by the user |
| `environment` | frame rate, grid, light and picture settings |
| `texture` | name of a texture and its picture files (`file`), and whether it is turned upside down (`invert`) or a cube (`cubemap`) |
| `material` | a material for the whole project |
| `object` | a model, made of components |
| `figure` | a skeleton with the objects that hang on it |
| `sequence` | a movement of a figure |
| `scene` | a scene with cameras, lights and moving objects |

### Components of an object

An object can hold `mesh`, `sphere`, `cylinder`, `cube`, `subdivision`, `path`, `textcom`, `modifier`, `image`, `namedobject` and `group`. Each can have a `name`, a `base` (where it is) and a `pivot` (about which point it turns); both have an `origin`, a point, and an `orientation`, a quaternion written as x, y, z, w. The basic shapes are stored by their measures; a cube, for example, has a `scale` with three floats and `divisions` with three whole numbers. To show them, a reader has to build the surface itself.

Seen from the front, x points to the right, y up and z towards the viewer.

### Mesh

| Block | Contents |
|---|---|
| `material` | the material for new faces; only its name matters |
| `smoothangle` | angle in degrees above which an edge is shown sharp, normally 45 |
| `materiallist` | names of the materials in use, one `materialname` for each |
| `points` | corners, `(x y z)` |
| `normals` | normals; normally left out |
| `edges` | edges with special settings: `(first second)` or `(first second sharpness)`; -1 is always sharp |
| `texcoords` | texture coordinates, `(u v)` |
| `faces` | the faces |

All lists are counted from 0. A face is written like this:

    4 5 2 -1 ( (4 9) (5 10) (1 7) (2 6) )

The four numbers at the front are the number of corners, the flags, the material and the normal of the face (-1 for none). Then comes a group for each corner: the point, the normal if the face has normals, and the texture coordinates if it has any.

| Flag | Meaning |
|---|---|
| 1 | the back of the face is shown too |
| 2 | the corners have normals |
| 4 | the corners have texture coordinates |

### Material

A material has a name, a `surface` and possibly a `backsurface`. Within a surface, `ambiant` (spelled like this), `diffuse`, `specular` and `emissive` each hold a colour (`rgb`, three numbers up to 255), a `factor` and possibly a `texturename`. `alpha` goes from 0 (clear) to 255 (solid). `phongsize` and `brilliance` describe the gloss. `map` gives other uses of a texture by `kind`.

### Bones

A `bone` has a name, a `length`, a `diameter`, an `orientation`, limits for its turning (`dof`), further bones, and an `influence` of six floats: position, inner and outer radius at the lower end, the same at the upper end. A point inside the inner capsule gets the full weight; between the two capsules the weight falls evenly to 0. The weights of all bones are divided by their sum.

## Open questions and notes

- Anim8or Transl8or marks several blocks as not covered by the official description when it was written: `layer` and `morphoffsets` in a mesh, and the two extra numbers of a key in a movement.
- According to the same source, Anim8or ignores the `normals` of a mesh; they can be written for the sake of other programs.

## Sources

- Date: <https://en.wikipedia.org/wiki/Anim8or>
- [JeremyAnsel.Media.An8](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/README.md)
- [the file](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/An8File.cs)
- [the mesh](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/An8Mesh.cs)
- [the face](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/An8Face.cs)
- [the material's surface](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/An8Surface.cs)
- [the way the text is cut up](https://github.com/JeremyAnsel/JeremyAnsel.Media.An8/blob/52f15d97411a422c288d91a5d4ecf96cf91a2040/JeremyAnsel.Media.An8/JeremyAnsel.Media.An8/Tokenizer.cs)
- [Anim8or Transl8or](https://github.com/CounterMatter/Anim8orTransl8or/blob/894ad0d58b06dc3cf8d78177c011e42152a64ac7/README.md)
- [a class for each block](https://github.com/CounterMatter/Anim8orTransl8or/blob/894ad0d58b06dc3cf8d78177c011e42152a64ac7/Common/An8/V100/ANIM8OR.cs)
- [the reader](https://github.com/CounterMatter/Anim8orTransl8or/blob/894ad0d58b06dc3cf8d78177c011e42152a64ac7/Common/An8/Serializer.cs)
