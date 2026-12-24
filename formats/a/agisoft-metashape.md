---
id: agisoft-metashape
name: "Agisoft Metashape and PhotoScan files"
also_known_as: ["PhotoScan project", "PSX", "PSZ", "OC3"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["psx", "psz", "oc3", "tls"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Agisoft"]
first_released: "<=2010"
date_basis: "sourced limit: Wikipedia gives 2010 as the year of release, [Metashape](https://en.wikipedia.org/wiki/Metashape)"
registry_ids:
  just_solve: "Agisoft"
  pronom: ["fmt/1502", "fmt/1503", "fmt/1504", "fmt/1505"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Agisoft Metashape and PhotoScan files

Metashape, called PhotoScan in earlier years, turns a set of photographs into a cloud of points and a textured model. Its project says where every photograph was taken, how the lens bends the picture and which files hold the results. A project is either one ZIP file (`.psz`) or a small text with a folder beside it (`.psx`). In that folder the dense point clouds and tiled models lie in files of their own, `.oc3` and `.tls`.

## How to recognise it

| File | Start |
|---|---|
| `.psz` | a ZIP file (`50 4B 03 04`) with `doc.xml` inside |
| `.psx` | XML text with the root element `<document` |
| `.oc3` | `4F 43 01 02`, "OC" and two bytes |
| `.tls` | `54 4C 01 02`, "TL" and two bytes |

## Versions and variants

| Ending | Contents |
|---|---|
| `.psz` | the whole project except the photographs |
| `.psx` | points to the folder `NAME.files`, where ZIP files lie inside folders |
| `.oc3` | point cloud sorted into a tree of cubes |
| `.tls` | tiled model |

## What opens it

| Program | What it does |
|---|---|
| CloudCompare | reads cameras, pictures and models from `.psz`; skips `.oc3` |
| EasyIDP | Python library, reads cameras and lens values from `.psz` and `.psx` |
| metashape-oc3-converter | small C program, `.oc3` to PLY; worked out from a single file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Metashape at Wikipedia](https://en.wikipedia.org/wiki/Metashape)
- [Agisoft at Just Solve](http://fileformats.archiveteam.org/wiki/Agisoft)
- [PhotoScanFilter.cpp](https://github.com/CloudCompare/CloudCompare/blob/8c0c8daefdc01cadb642c11baa8e27fc7aa7b29a/plugins/core/IO/qPhotoscanIO/src/PhotoScanFilter.cpp), CloudCompare's reader
- [metashape.py](https://github.com/UTokyo-FieldPhenomics-Lab/EasyIDP/blob/4ac26e24156230754f9ec6f636cd2ad2b2b5c2d7/src/easyidp/metashape.py), EasyIDP's reader, with pieces of real projects in the comments
- [README](https://github.com/mak8427/metashape-oc3-converter/blob/02b511fd131760f0fa6aa13b414055b883b6e886/README.md) and [oc3_to_ply.c](https://github.com/mak8427/metashape-oc3-converter/blob/02b511fd131760f0fa6aa13b414055b883b6e886/src/oc3_to_ply.c), the study of `.oc3`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [LAS and LAZ point cloud](../l/las-lidar.md) and [PLY Polygon File Format](../p/ply-polygon-file-format.md): open formats for point clouds
- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): open format for models

## Technical specification

### Projects

A `.psz` file is a ZIP archive with `doc.xml` and the data files that it names. A `.psx` file only leads to `NAME.files/project.zip`. From there the way goes on in steps, each with a `doc.xml` of its own:

| Archive | What its `doc.xml` holds |
|---|---|
| `NAME.files/project.zip` | `document` with the version, the list `chunks` with the path of each chunk (`0/chunk.zip`), dates and program version |
| `NAME.files/0/chunk.zip` | `chunk`: sensors, cameras, place in the world, list of frames (`0/frame.zip`) |
| `NAME.files/0/0/frame.zip` | the paths of the photographs, relative to this archive |

A chunk is one set of photographs. Its main elements:

| Element | Contents |
|---|---|
| `sensor` | a camera with lens: `id`, `type` (`frame` for an ordinary one), size of a pixel, focal length |
| `calibration` | inside `sensor`: size of the picture, `f` (older `fx` and `fy`), `cx` `cy`, `b1` `b2`, `k1` to `k4`, `p1` to `p4` |
| `camera` | one photograph: `id`, `sensor_id`, `label`, `enabled`; bands of a multispectral camera point to the first one with `master_id` |
| `transform` in `camera` | 16 numbers, row by row: from the camera to the chunk |
| `reference` in `camera` | measured position `x` `y` `z` and the angles `yaw` `pitch` `roll` |
| `transform` in `chunk` | rotation (9 numbers, row by row), translation (3) and scale: from the chunk to the world |
| `reference` in `chunk` | coordinate system as WKT text |
| `region` | centre, size and rotation of the box that is worked on |

`frame` names the results: point cloud, dense cloud, model with its mesh and texture. In a `.psz` file they can be files that other programs read as well; CloudCompare passes them to its ordinary readers by their ending. It also turns the y and z axes of each camera round, because its own cameras look the other way.

### OC3

Little-endian. The layout was worked out by one person from the files of one project; CloudCompare does not read it.

The header has 32 bytes: the mark, at byte 8 the length of the header (8 bytes) and at byte 16 the number of columns (4 bytes). For each column an entry of 48 bytes follows. It starts with `4F 43 03 04` and has the name at byte 16 (8 characters), a code for the type at byte 24 and the bits per value at byte 28.

| Column | Contents |
|---|---|
| `POSX` `POSY` `POSZ` | place inside the cube, 8 bits each |
| `NRMX` `NRMY` `NRMZ` | normal, signed 8 bits, divided by 127 |
| `CLR` and more letters | one colour band; 16 bits in the files that were studied, 32767 being the brightest |
| `CLAS` | class of the point |

Then come the points: the word `NODE`, at byte 8 their number (8 bytes), and from byte 16 one column after the other. The last 32 bytes of the file start with `4F 43 0B 0C`. They give the start of the tail at byte 16 and its length at byte 24.

The tail holds blocks with their length in 8 bytes at byte 8:

| Block | Contents |
|---|---|
| `4F 43 05 06` | at byte 64 the corner x y z and the sides x y z of the outer cube, as 8-byte floating point; then the bounds |
| `4F 43 07 08` | a table: name at byte 16, bits per value at 28, count at 32, values from 56 |
| `4F 43 09 0A` | not known |

There are three tables, with one value for each node of the tree. `TREE` has a byte with one bit for each of the eight children that exist; the nodes stand in depth-first order, the parent before its children. `OFFS` is the first point of the node and `SIZE` the number of its points. In the number of a child, bit 0 stands for x, bit 1 for y and bit 2 for z. At depth d the outer cube is cut into 2^d parts along each side:

`x = corner + side × (cell + POSX / 256) / 2^d`

The leaves hold the points; the nodes above them hold thinner copies.

## Open questions and notes

- The author of the OC3 study calls the scale of the coordinates a conclusion, not a fact from the maker.
- No description of `.tls` was found.
- Just Solve also names `.oct` for older dense clouds.

## Sources

- Date: <https://en.wikipedia.org/wiki/Metashape>
- PRONOM signatures [fmt/1502](https://github.com/nationalarchives/pronom-signatures/blob/c105fa4266a10550981c72ab42603b1feded3b17/signatures/fmt/1502.json), [fmt/1503](https://github.com/nationalarchives/pronom-signatures/blob/c105fa4266a10550981c72ab42603b1feded3b17/signatures/fmt/1503.json), [fmt/1504](https://github.com/nationalarchives/pronom-signatures/blob/c105fa4266a10550981c72ab42603b1feded3b17/signatures/fmt/1504.json) and [fmt/1505](https://github.com/nationalarchives/pronom-signatures/blob/c105fa4266a10550981c72ab42603b1feded3b17/signatures/fmt/1505.json)
- [Metashape at Wikipedia](https://en.wikipedia.org/wiki/Metashape)
- [Agisoft at Just Solve](http://fileformats.archiveteam.org/wiki/Agisoft)
- [PhotoScanFilter.cpp](https://github.com/CloudCompare/CloudCompare/blob/8c0c8daefdc01cadb642c11baa8e27fc7aa7b29a/plugins/core/IO/qPhotoscanIO/src/PhotoScanFilter.cpp)
- [metashape.py](https://github.com/UTokyo-FieldPhenomics-Lab/EasyIDP/blob/4ac26e24156230754f9ec6f636cd2ad2b2b5c2d7/src/easyidp/metashape.py)
- [README](https://github.com/mak8427/metashape-oc3-converter/blob/02b511fd131760f0fa6aa13b414055b883b6e886/README.md)
- [oc3_to_ply.c](https://github.com/mak8427/metashape-oc3-converter/blob/02b511fd131760f0fa6aa13b414055b883b6e886/src/oc3_to_ply.c)
