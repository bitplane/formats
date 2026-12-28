---
id: digistar-vla
name: "Digistar II VLA"
also_known_as: ["VLA"]
kinds: ["3D model or scene", "vector"]
extensions: ["vla"]
mime_types: []
platforms: []
developers: ["Evans & Sutherland"]
first_released: "<=2002"
date_basis: "sourced limit: the description by Paul Bourke is of 2002; Digistar II came out in 1995, [Wikipedia](https://en.wikipedia.org/wiki/Digistar)"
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

# Digistar II VLA

A model made of lines and dots for Digistar II, a projector for planetariums by Evans & Sutherland. The projector drew with a beam like a pen plotter, so the file has only points and strokes with a brightness, and no surfaces. The files were a way to bring models from other programs into the dome.

## How to recognise it

A text file with lines such as `set filetype NEW` and `set coordsys RIGHT` at the top, and then lines with one letter and four numbers.

## Versions and variants

The keyword `filetype` tells two versions apart: `OLD` for the first Digistar and `NEW` for the one described here. The old one was not found described.

## What opens it

| Program | What it does |
|---|---|
| IVCON | a converter by John Burkardt, with source code; it reads and writes the lines, and ignores the settings at the top |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Digistar II VLA file format](https://paulbourke.net/dataformats/vla/), by Paul Bourke, 2002: a full description
- [ivcon.cpp](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.cpp) and [its manual](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.html): a second reader and writer, dated 1999
- [Digistar, at Wikipedia](https://en.wikipedia.org/wiki/Digistar): the projector

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "Digistar", and the [maker's site](https://www.es.com/) was looked at. It sells newer versions and offers no old software.

## Related formats

- [MOVIE.BYU geometry](../m/movie-byu.md) and [Wavefront OBJ model and MTL material](../w/wavefront-obj.md) are formats that IVCON converts to and from.

## Technical specification

Capital and small letters mean the same. A line that begins with `;` is a comment.

**Settings:** `set`, a keyword and its value, in any order.

| Keyword | Value |
|---|---|
| comment | text about the model; may come several times |
| author, site | who made the file, and where it was made or will be shown |
| coordsys | `RIGHT` (the default): right-handed, in light years; `LEFT`: left-handed, in metres |
| intensity | `EXPLICIT`: use the brightness of each line; `FULL`: ignore it |
| defaultdraw | `stellar`, `obstinate`, `galactic` or `precess` |
| filetype | `OLD` or `NEW` |
| filecontent | `DOTS` or `LINES`; with `LINES` there may also be dots |
| parametric | `PARAMETRIC` or `NON_PARAMETRIC` |
| depthcue | a number n: the brightness falls with 1/rⁿ at the distance r |
| library_id | no explanation given |

An obstinate model does not move with the viewer at all. A galactic one follows turns of the viewer but not moves. A model with `precess` does the same and also follows the slow turning of the axis of the Earth.

**Drawing:** a letter, then x, y, z and the brightness from 0 to 1.

| Letter | Meaning |
|---|---|
| D | a dot |
| P | move the beam without drawing |
| L | a line from the last place to this one |
| V | only in parametric files: a step dx, dy, dz that belongs to the point before; at the time u between 0 and 1 the point is at x + u·dx, y + u·dy, z + u·dz |

## Open questions and notes

- IVCON knows only `P` and `L`, not dots and steps.

## Sources

- Date: the description by Paul Bourke is of 2002; Digistar II came out in 1995, [Wikipedia](https://en.wikipedia.org/wiki/Digistar)
- [Digistar II VLA file format](https://paulbourke.net/dataformats/vla/)
- [ivcon.cpp](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.cpp)
- [its manual](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.html)
- [Digistar, at Wikipedia](https://en.wikipedia.org/wiki/Digistar)
