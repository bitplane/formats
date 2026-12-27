---
id: pro100-sto-meb
name: "PRO100 project and catalogue element"
also_known_as: ["PRO100 STO", "PRO100 MEB"]
kinds: ["3D model or scene"]
extensions: ["sto", "meb"]
mime_types: []
platforms: ["Windows"]
developers: ["Ecru"]
first_released: ""
date_basis: "the manual has no date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# PRO100 project and catalogue element

PRO100 is a program for designing furniture and rooms. A project with a whole room is kept in a file with the ending sto. A piece of furniture or a part of one, kept in the program's catalogue, has the ending meb. The layout of both is not public as far as we found; the manual tells what they contain and how they behave.

## How to recognise it

By the ending.

## Versions and variants

| Ending | Contents |
|---|---|
| sto | a project; the templates for new rooms are the same kind of file |
| meb | furniture, elements or collections ("varia") of the catalogue |
| ~sto | the previous state of a project, kept when it is saved |
| ~meb | the state of a catalogue file before it was converted |

A backup only has another ending. To use it again, change the ending back to sto or meb.

## What opens it

| Program | What it does |
|---|---|
| PRO100 (Ecru) | the program itself |

No other program that reads these files was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PRO100 user's manual (PDF)](http://download.pro100.eu/en/pro100_manual_en.pdf)

## Samples

None recorded yet.

## Original software

- [PRO100 demo](https://www.ecru.pl/en/dnd2/cty/free-trials), the maker's page: the current version for Windows, free (2.5 GB). It cannot save, print or export, so it makes no samples. No older version was found

It was not opened for this page.

## Related formats

None known.

## Technical specification

Not public. From the manual:

- The files change with the versions of the program. An older version cannot open a file from a newer one. The program can convert a whole catalogue for an earlier version. The manual names no such way for projects.
- Pictures for the surfaces are not in the file. It only keeps the place of each picture in the folder of materials. So a file that moves to another computer needs the same pictures in the same place.

## Open questions and notes

- The same program keeps outlines in files with the ending shp. They have no relation known to us with the shapefiles of ESRI.
- The program's name was searched in GitHub's list of projects; no reader was found.

## Sources

- [PRO100 user's manual (PDF)](http://download.pro100.eu/en/pro100_manual_en.pdf)
- [Ecru: free trials](https://www.ecru.pl/en/dnd2/cty/free-trials)
