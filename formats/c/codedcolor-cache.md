---
id: codedcolor-cache
name: "CodedColor picture cache"
also_known_as: ["PANO"]
kinds: ["document, catalogue or container"]
extensions: ["dat", "pano"]
mime_types: []
platforms: ["Windows"]
developers: ["1STEIN"]
first_released: "<=2004"
date_basis: "sourced limit: the package at the Internet Archive"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "viewer or converter"
status: researched
needs: ["samples", "reverse engineering"]
---

# CodedColor picture cache

Small preview pictures that CodedColor PhotoStudio keeps, so that a folder opens quickly the next time. The program manages and changes photos under Windows.

## How to recognise it

Only the endings are known. `.dat` is used by very many programs.

## Versions and variants

Konvertor's list has two entries for the program: `.dat`, "CodedColors cache", and `.pano`, "CodedColor". The second is probably a panorama, going by its name.

## What opens it

| Program | What it does |
|---|---|
| CodedColor PhotoStudio (Windows) | the program itself |
| Konvertor (Windows, closed) | reads both files, by its own list |

None of the programs was run for this page.

## Documentation

No description of the bytes was found.

- [Database options](https://codedcolor.com/en/help/optiondatabase.htm), from the maker's help
- [Backing up the database](https://codedcolor.com/en/help/backupdatabase.htm), the same help
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names both files

## Samples

None recorded yet.

## Original software

- [CodedColor PhotoStudio Pro 3.51](https://archive.org/details/tucows_365817_CodedColor_PhotoStudio_Pro) (2004) for Windows. The package was not unpacked for this page.
- [Maker's site](https://codedcolor.com/en/), not opened for this page

## Related formats

None known.

## Technical specification

The bytes aren't described anywhere that was found. By the maker's help, the previews are single files in a folder, made when they are needed. The user can choose the width and can empty the folder. The help doesn't name the ending. Notes on the pictures are kept elsewhere, in the file `Data\FILES.BIN`, which is XML in a packed form.

## Open questions and notes

- See whether a cache file is a JPEG picture with another ending

## Sources

- The date: [CodedColor PhotoStudio Pro](https://archive.org/details/tucows_365817_CodedColor_PhotoStudio_Pro)
- [Database options](https://codedcolor.com/en/help/optiondatabase.htm)
- [Backing up the database](https://codedcolor.com/en/help/backupdatabase.htm)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
