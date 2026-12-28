---
id: turbo-silver-tddd
name: "TDDD (Turbo Silver and Imagine objects)"
also_known_as: ["3D Data Description", "TDDD", "Imagine object", "Turbo Silver object", "T3D"]
kinds: ["3D model or scene"]
extensions: ["iob", "obj", "tdd", "cel", "t3d"]
mime_types: []
platforms: ["Amiga", "DOS"]
developers: ["Impulse"]
first_released: "<=1988"
date_basis: "sourced limit: the date of Turbo Silver 3.0 in a list of its disks"
registry_ids:
  just_solve: "TDDD; Imagine Object File"
  pronom: ["fmt/1206"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# TDDD (Turbo Silver and Imagine objects)

TDDD holds 3D objects as points, edges and triangles, with colours, textures and lamps. Impulse made it for Turbo Silver on the Amiga and kept it for the program that followed, Imagine. Turbo Silver also stores whole scenes in it.

## How to recognise it

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FORM` |
| 4 | 4 | length, big-endian |
| 8 | 4 | `TDDD` |

Imagine names its files `.iob`, some collections use `.obj`. That ending also belongs to many other formats, among them the text files of Wavefront.

## Versions and variants

| Program | What the file holds |
|---|---|
| Turbo Silver 3 | an `INFO` block with camera, sky and paths, then `OBJ ` blocks. Objects can point to other files (`EXTR`). |
| Imagine 3.0 | `OBJ ` blocks only. New blocks replace old ones: `SHP2` for `SHAP`, `SPC1` for `SPEC`, `PRP1` for `PRP0`, `INT1` for `INTS`, `TXT3` and `BRS4` for textures. |
| Later files | `PNT2`, `EDG2` and `FAC2`, with 4-byte counts and numbers, for larger objects. We know them only from the Blender importer. |

A text form exists too: see [TTDDD (Textual Three-Dimensional Data Description)](../t/ttddd.md).

## What opens it

| Program | What it does |
|---|---|
| Imagine-T3D-Importer | import script for Blender by wizardgsz. It reads names, positions, points, edges, faces, colours and a few surface values, and skips the rest. |
| RayStorm | a ray tracer that began on the Amiga. Its module for these files, from 1996, reads the objects of Imagine 3.0 and 4.0. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Turbo Silver file formats, from Impulse's "File formats" disk, posted by Helge Egelund Rasmussen](http://cd.textfiles.com/graphics16000/FORMATS/TURBOSLR/TRBSLVRB.FRM)
- [FORM TDDD, Imagine 3.0 object file format, by S. Kirvan, Impulse, May 1994](http://www.textfiles.com/programming/FORMATS/t3d_doc1.txt)
- [The Turbo Silver text on Paul Bourke's site](https://paulbourke.net/dataformats/tddd/)
- [Import script for Blender](https://github.com/wizardgsz/Imagine-T3D-Importer/blob/35c7917b1603040fb8bc827f8608d8f10ffd17ff/io_import_scene_tddd.py)
- [RayStorm's reader, by Andreas Heumann and Mike Hesser](https://github.com/privatosan/RayStorm/blob/17e27259a8a1d6b2fcfa16886c6e4cdd81be8cfa/src/modules/tddd/tddd.cpp)
- [Just Solve the File Format Problem: TDDD](http://fileformats.archiveteam.org/wiki/TDDD) and [Imagine Object File](http://fileformats.archiveteam.org/wiki/Imagine_Object_File)
- [TDDDB.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTDDD%2FTDDDB.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

The import script's own [notes](https://github.com/wizardgsz/Imagine-T3D-Importer/blob/35c7917b1603040fb8bc827f8608d8f10ffd17ff/README.md) name Aminet's folder `pix/3dobj` as a place with sample objects.

- [Examples of the first TTDDD package](https://web.archive.org/web/20210120024450/http://memphisamigagroup.net/diskmags/199101/TTDDD/Examples/) (1990) at the Wayback Machine: three files with a link of a chain, and a chain that is there as TDDD and as text
- [Commodore Amiga Applications](https://archive.org/details/CommodoreAmigaApplicationsADF) at the Internet Archive has disks with objects for Turbo Silver: Schram Object Disk 1 (1988), and Architectural Design, Future Design and Microbots by Antic Publishing (1991). They were not opened

## Original software

- [Commodore Amiga Applications](https://archive.org/details/CommodoreAmigaApplicationsADF) at the Internet Archive has disks of Silver 1.0 (1987), Turbo Silver Pro 3.0A (October 1988) and 3.01SV (May 1989), and of Imagine 1.0 (1991) to 4.0 (1995)
- [Imagine 2.0, 3.0 and 4.0 for DOS](https://archive.org/details/imagine-3D-for-DOS) at the Internet Archive
- [Imagine 5.13 for the Amiga](https://archive.org/details/Imagine3D) (1998) at the Internet Archive
- [Imagine 2.0 for Windows](https://archive.org/details/ifw-20.7z) (1999) at the Internet Archive

None of them was opened for this page.

## Related formats

- [TTDDD (Textual Three-Dimensional Data Description)](../t/ttddd.md): the same data as text
- [Imagine texture](../i/imagine-texture.md): textures of the same program

## Technical specification

The file is an IFF file: each block has a 4-letter name, a 4-byte length and its data, with one more byte if the length is odd. All numbers are big-endian, also in files made on a PC. Coordinates and other fractions are 32-bit whole numbers that are divided by 65536. Colours are red, green, blue, one byte each. The single ones have a zero byte in front.

**Structure.** An `OBJ ` block holds one object with all its parts. Each part starts with a `DESC` block. The blocks of its children follow, and then an empty `TOBJ` that closes it.

**In `DESC`:**

| Block | Length | Contents |
|---|---|---|
| `NAME` | 18 | name |
| `SHAP` | 4 | shape (0 sphere, 1 stencil, 2 object with points, 4 surface, 5 ground), then lamp (0 none, 1 sun, 2 lamp) |
| `SHP2` | 4 | Imagine: shape (0, 2 or 5), then lamp as a set of bits |
| `POSI` | 12 | position |
| `AXIS` | 36 | directions of the x, y and z axes |
| `SIZE` | 12 | size along each axis; for a sphere, x is the radius |
| `PNTS` | 2 + 12 n | number of points, then x, y, z of each |
| `EDGE` | 2 + 4 n | number of edges, then two point numbers for each |
| `FACE` | 2 + 6 n | number of triangles, then three **edge** numbers for each |
| `COLR`, `REFL`, `TRAN` | 4 | colour, reflection, transparency of the whole object |
| `CLST`, `RLST`, `TLST` | 2 + 3 n | the same for each face |
| `BBOX` | 24 | Imagine: smallest x, y, z, then largest, measured from the object's position |
| `FGR2` | varies | Imagine: a named group of faces |

Points, edges and faces are counted from 0. A triangle names its edges, so a reader has to look up the points of the first two edges to get its corners. Imagine itself sometimes looks at the first two only.

**In `INFO` (Turbo Silver):** `BRSH`, `STNC` and `TXTR` with a number and a file name of 80 characters, `OBSV` with the camera, `OTRK` and `OSTR` with its paths, `FADE`, `SKYC` for the colours of horizon and zenith, `AMBI` for ambient light and `GLB0` for settings. The camera looks along its own y axis, and z points up.

## Open questions and notes

- The Turbo Silver text gives 4 + 4 n bytes for `EDGE`, but describes a count of 2 bytes. The Imagine text says 2 + 4 n, and both readers take it that way.
- The importer reads point numbers as signed. The documents have them as unsigned.
- Objects from Imagine's "Forms" editor have no `PNTS` block. The document gives the control points in `FOR2` and calls the calculation proprietary.
- The Turbo Silver text calls shape 3 illegal.

## Sources

- Date: [Commodore Amiga Applications](https://archive.org/details/CommodoreAmigaApplicationsADF) at the Internet Archive, names of the disks
- [Wikipedia: Imagine](https://en.wikipedia.org/wiki/Imagine_(3D_modeling_software))
- [Turbo Silver file formats, from Impulse's "File formats" disk, posted by Helge Egelund Rasmussen](http://cd.textfiles.com/graphics16000/FORMATS/TURBOSLR/TRBSLVRB.FRM)
- [FORM TDDD, Imagine 3.0 object file format, by S. Kirvan, Impulse, May 1994](http://www.textfiles.com/programming/FORMATS/t3d_doc1.txt)
- [The Turbo Silver text on Paul Bourke's site](https://paulbourke.net/dataformats/tddd/)
- [Import script for Blender](https://github.com/wizardgsz/Imagine-T3D-Importer/blob/35c7917b1603040fb8bc827f8608d8f10ffd17ff/io_import_scene_tddd.py)
- [RayStorm's reader, by Andreas Heumann and Mike Hesser](https://github.com/privatosan/RayStorm/blob/17e27259a8a1d6b2fcfa16886c6e4cdd81be8cfa/src/modules/tddd/tddd.cpp)
- [Just Solve the File Format Problem: TDDD](http://fileformats.archiveteam.org/wiki/TDDD)
- [Imagine Object File](http://fileformats.archiveteam.org/wiki/Imagine_Object_File)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
