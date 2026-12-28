---
id: survex-svx
name: "Survex survey data (SVX)"
also_known_as: ["Survex Cavern data"]
kinds: ["scientific or geospatial"]
extensions: ["svx"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Olly Betts", "Survex project"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Survex survey data (SVX)

Measurements taken in a cave, written as text for the program Survex. Each line gives two points and the length, direction and slope between them. Survex makes a 3D line drawing from it.

## How to recognise it

A text file with commands that start with `*`, such as `*begin` and `*data`. A `;` starts a comment.

## Versions and variants

No versions. Newer releases of Survex add commands.

## What opens it

| Program | What it does |
|---|---|
| Survex (Windows, macOS, Linux, free) | the original program; its part `cavern` makes a `.3d` file from the text |

## Documentation

- [Data files](https://survex.com/docs/manual/datafile.htm), Survex manual
- [How do I?](https://survex.com/docs/manual/svxhowto.htm), Survex manual, with examples
- [Survex, source code](https://github.com/ojwb/survex/tree/d785a2935ab0677aea791e16d9365fe3b6ea0a79)

## Samples

- The [chapter with examples](https://survex.com/docs/manual/svxhowto.htm) of the manual shows short files

## Original software

- [Survex](https://survex.com/)

## Related formats

- [Survex 3D image file (3D)](../s/survex-3d.md): the drawing made from it
- [Therion cave survey (TH, TH2)](../t/therion.md): data files with nearly the same way of writing

## Technical specification

Text in ASCII or UTF-8. The most common commands:

| Command | Meaning |
|---|---|
| `*begin NAME`, `*end NAME` | a survey, which can lie inside another |
| `*data normal from to tape compass clino` | order of the columns that follow |
| `*fix` | position of a point |
| `*equate` | two names for one point |
| `*entrance` | the point is an entrance |
| `*include` | reads another file |

The characters with a special meaning can be changed inside the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Data files](https://survex.com/docs/manual/datafile.htm)
- [How do I?](https://survex.com/docs/manual/svxhowto.htm)
- [Survex, source code](https://github.com/ojwb/survex/tree/d785a2935ab0677aea791e16d9365fe3b6ea0a79)
