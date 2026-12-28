---
id: vda-fs
name: "VDA-FS"
also_known_as: ["VDAFS"]
kinds: ["3D model or scene"]
extensions: ["vda"]
mime_types: []
platforms: []
developers: ["Verband der Automobilindustrie"]
first_released: "<=1986"
date_basis: "sourced limit: DIN 66301 is of July 1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vdafsCADDataExchangeFormat"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# VDA-FS

A text format of the German car makers' association for passing curved surfaces between CAD programs. The name stands for "Verband der Automobilindustrie - Flächenschnittstelle". STEP took its place.

## How to recognise it

The first line is a name, `=`, `HEADER`, `/` and a number, with any spaces between. Lines have 80 characters, and the last eight are a line number that goes up by 10. The extension is `.vda`.

## Versions and variants

- **1.0**: became the German standard DIN 66301, in July 1986
- **2.0**: announced in 1987, with more in it than 1.0

Every sample says `VDAFS VERSION : 2.0` in its header.

## What opens it

| Program | What it does |
|---|---|
| CAD programs of the 1990s such as SurfCam, PowerMill and Vericut (closed) | came with samples |

## Documentation

The standard itself was not found. For version 2.0 it is called "VDA/VDMA VDA-Flächenschnittstelle (VDAFS) Version 2.0".
- [PTC Translator Products User Guide](https://archive.org/details/manualzilla-id-6923529), about a program for CADDS that reads and writes versions 1.0 and 2.0
- [Product data exchange](https://archive.org/details/productdataexcha0000bloo) (1995), a book by M. Susan Bloor, with the date of DIN 66301. Only parts of it were seen, in the search of the Internet Archive

## Samples

- 12 files on [DiscMaster](https://discmaster.textfiles.com/search?format=vdafsCADDataExchangeFormat), five different ones

## Original software

None; it is an exchange format.

## Related formats

- [IGES](../i/iges.md) does the same job

## Technical specification

Worked out from the five different samples, without the standard. Every object in them has exactly as many numbers as the rules below say, all names point to objects that exist, and the pictures look right.

Use the first 72 characters of each line and join the lines. Lines that start with `$$` are comments. The number after `HEADER /` says how many lines the header has, the first one included; the others are free text about the sender, the part and the unit.

After that each object is `NAME = KIND / values`, with commas between the values. Fractions can have an `E` or `D` exponent. Angles are in degrees.

| Kind | Values |
|---|---|
| `POINT` | x, y, z |
| `PSET` | n, then n points; a line through points |
| `CIRCLE` | middle point, radius, two directions of length 1, start and end angle |
| `CURVE` | n, n + 1 parameters, then n pieces: k, and k factors for each of x, y and z |
| `SURF` | m, n, m + 1 and n + 1 parameters, then m × n patches: a, b, and a × b factors for each of x, y and z |
| `CONS` | surface, curve, start and end parameter, n, n + 1 parameters, then n pieces: k, and k factors for each of u and v |
| `FACE` | surface, number of loops, then for each loop the number of parts and for each part a `CONS`, its start and its end |
| `GROUP` | n, then n names |
| `BEGINSET`, `ENDSET` | mark a set; no values |
| `END` | end of the file, under the name of the header |

**Curves** are polynomials. The factors are for the powers 0, 1, 2 and up of a number that runs from 0 to 1 within each piece. A point on a circle is the middle + radius × (cos × first direction + sin × second direction).

**Surfaces** are polynomials in u and v. In the factors the power of u goes up fastest, and in the list of patches u goes first too. Within a patch both run from 0 to 1. The parameters at the start say where each patch begins in the surface's own u and v.

**A `CONS` is a curve that lies on a surface,** given in the u and v of that surface. The curve that it names is the same line in space. Drawn both ways, the two fall on each other in the samples.

**A `FACE` is a surface cut by loops** of such curves. The first is probably the outside and the others are holes, as only one sample has faces with more than one loop.

## Open questions and notes

- The standard has more kinds than these; matrices, for example, were not in the samples

## Sources

- <https://en.wikipedia.org/wiki/VDA-FS>
- <https://discmaster.textfiles.com/search?format=vdafsCADDataExchangeFormat>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `vdafsCADDataExchangeFormat`
- Date: [Product data exchange](https://archive.org/details/productdataexcha0000bloo)
- [PTC Translator Products User Guide](https://archive.org/details/manualzilla-id-6923529)
