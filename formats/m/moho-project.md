---
id: moho-project
name: "Moho project (MOHO, MOHOPROJ)"
also_known_as: ["Anime Studio project"]
kinds: ["animation", "vector"]
extensions: ["moho", "mohoproj"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Lost Marble", "Smith Micro Software"]
first_released: "<=2020"
date_basis: "sourced limit: moho-template, which is about Moho 13"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation"]
---

# Moho project (MOHO, MOHOPROJ)

Projects of Moho, a program for cartoon films with figures that move by their bones. From 2007 to 2016 it was called Anime Studio. Its version 11 of 2015 was the first that could write JSON.

## How to recognise it

A `.moho` file is a ZIP file whose first entry is `Project.mohoproj`, by TrID's list.

## Versions and variants

| Ending | What it is |
|---|---|
| `.moho` | ZIP file with the project, a small preview and the things that go with it |
| `.mohoproj` | the project alone, as JSON text; Moho opens this too |

## What opens it

| Program | What it does |
|---|---|
| Moho (Windows, macOS; closed) | the program itself |
| any ZIP program and text editor | take the parts out of the file and show the JSON text |

## Documentation

- [`README.md` of moho-template](https://github.com/jolexxa/moho-template/blob/901fec2089c4a35f89fc546f84c85cc621d4e7be/README.md): what is in the files of Moho 13, by a user who keeps them in Git
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/moho.trid.xml), from 6 files
- [Moho](https://en.wikipedia.org/wiki/Moho_(software)), at Wikipedia: names, owners and versions

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Synfig animation (SIF, SIFZ)](../s/synfig-sif.md): an open program for the same kind of film
- [Pencil2D project (PCLX, PCL)](../p/pencil2d-project.md): another open program

## Technical specification

The project is a JSON text, so it can be read and compared. By moho-template, two versions of it can't be merged by hand. The preview is `preview.jpg`, and can be switched off in the program.

The maker's description of the older Anime Studio file was found only as a dead link.

## Open questions and notes

None recorded yet.

## Sources

- [`README.md` of moho-template](https://github.com/jolexxa/moho-template/blob/901fec2089c4a35f89fc546f84c85cc621d4e7be/README.md)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/moho.trid.xml)
- [Moho](https://en.wikipedia.org/wiki/Moho_(software))
