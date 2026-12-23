---
id: cinema-4d-catalog
name: "Cinema 4D catalog"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["cat"]
mime_types: []
platforms: []
developers: ["Maxon"]
first_released: "~2008"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["maxonCinema4DCatalog"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Cinema 4D catalog

A catalogue file of Cinema 4D, a program for 3D pictures and animation by Maxon. It holds small preview pictures.

## How to recognise it

Names other tools give it: `Maxon Cinema 4D Catalog`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | unpacks the pictures inside: preview pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: maxonCinema4DCatalog](https://sembiance.com/fileFormatSamples/image/maxonCinema4DCatalog/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the kind of the previews

## Technical specification

Not written yet.

## Open questions and notes

- deark finds the JPEG previews by searching for them; no open tool was found that understands the rest of the file.
- TrID knows several other files of Cinema 4D, but not this one.
- Cinema 4D itself dates from 1990, by [Wikipedia](https://en.wikipedia.org/wiki/Cinema_4D).

## Sources

- Date: <https://en.wikipedia.org/wiki/Cinema_4D>
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1697
