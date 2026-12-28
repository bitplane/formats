---
id: moho-project
name: "Moho project (MOHO, MOHOPROJ)"
also_known_as: ["Anime Studio project", "ANME"]
kinds: ["animation", "vector"]
extensions: ["moho", "mohoproj", "anme"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Lost Marble", "Smith Micro Software"]
first_released: "<=2009"
date_basis: "sourced limit: the copyright years in the manual of Anime Studio Debut 6; the program itself is from 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "versions"]
---

# Moho project (MOHO, MOHOPROJ)

Projects of Moho, a program for cartoon films with figures that move by their bones. From 2007 to 2016 it was called Anime Studio. Its version 11 of 2015 was the first that could write JSON.

## How to recognise it

By TrID's lists:

| Kind | Beginning |
|---|---|
| `.moho` of today | a ZIP file whose first entry is `Project.mohoproj` |
| `.anme` | the text `application/x-vnd.lm_mohodoc` |

How the `.moho` files of the first versions begin was not found.

## Versions and variants

| Ending | What it is |
|---|---|
| `.moho` | ZIP file with the project, a small preview and the things that go with it |
| `.mohoproj` | the project alone, as JSON text; Moho opens this too |
| `.anme` | the file of Anime Studio, until version 11 brought JSON. It holds words such as `created in Moho version`, so at least a part of it is text |
| `.moho`, before 2007 | the file of the first Moho. Anime Studio 6 can still import it |

## What opens it

| Program | What it does |
|---|---|
| Moho (Windows, macOS; closed) | the program itself |
| [Godot Moho Importer](https://github.com/jpdurigan/godot_moho_importer/blob/a339cae20f40ad6db2ae8c48d3e0f860e556b884/README.md) (open source) | turns a `.mohoproj` into a scene for the game engine Godot: bones, switches, groups and pictures, but no drawings that change their shape |
| any ZIP program and text editor | take the parts out of the file and show the JSON text |

## Documentation

- [`README.md` of moho-template](https://github.com/jolexxa/moho-template/blob/901fec2089c4a35f89fc546f84c85cc621d4e7be/README.md): what is in the files of Moho 13, by a user who keeps them in Git
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/moho.trid.xml), from 6 files
- [Moho](https://en.wikipedia.org/wiki/Moho_(software)), at Wikipedia: names, owners and versions
- [Manual of Anime Studio Debut 6](https://archive.org/details/manualzilla-id-5736649) (2009): names `.anme` as its own file and `.moho` as the older one; it doesn't describe them
- [TrID's definition of `.anme`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/anme.trid.xml), from 110 files
- Moho's forum has [a thread on the oldest files](https://www.lostmarble.com/forum/viewtopic.php?p=176462) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

Moho, by Lost Marble:

- [1.2](https://archive.org/details/moho_win32_1.2) for Windows, 1999
- [3.5](https://archive.org/details/moho_win32_3.5) for Windows, 2002
- [4.0 to 4.6.1](https://archive.org/details/moho_win32_4.6.1), five versions for Windows, 2002 and 2003
- [5.0](https://archive.org/details/moho_win32_5.0__) for Windows, 2005
- [4.6 and 5.0](https://archive.org/details/moho_linux_5.0__) for Linux

Anime Studio:

- [5](https://archive.org/details/efrsa-00015-pc) for Windows, by e frontier, 2007; it can be tried for 30 days
- [Debut 7](https://archive.org/details/asdebut-7) for Windows and macOS, by Smith Micro, 2010
- [Debut 8](https://archive.org/details/aime-studio-debut-8-win) for Windows, 2011
- [Pro 8](https://archive.org/details/anime-studio-pro-8-osx) for macOS

None of them was opened for this page.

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
- [Manual of Anime Studio Debut 6](https://archive.org/details/manualzilla-id-5736649)
- [Godot Moho Importer](https://github.com/jpdurigan/godot_moho_importer/blob/a339cae20f40ad6db2ae8c48d3e0f860e556b884/README.md)
- [TrID's definition of `.anme`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/anme.trid.xml)
