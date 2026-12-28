---
id: live-interior-3d
name: "Live Interior 3D project"
also_known_as: ["LIZD", "LI3D"]
kinds: ["3D model or scene"]
extensions: ["lizd", "li3d", "lhzd"]
mime_types: ["application/vnd.belightsoft.lhzd+zip"]
platforms: ["macOS", "Windows"]
developers: ["BeLight Software"]
first_released: "~2007"
date_basis: "sourced estimate: the manual of 2014 has a copyright from 2007 on"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Live Interior 3D project

Flats and houses drawn with Live Interior 3D, a program for interior design. The file holds the floor plan, the furniture and the materials used.

## How to recognise it

The bytes at the start aren't known for `.lizd`. `.lhzd`, the form of the later program Live Home 3D, is a ZIP archive, so it starts with `PK`.

## Versions and variants

- `.li3d` is the usual form on the Mac. It is a bundle, that means a folder that looks like one file
- `.lizd` is one packed file, meant for e-mail and for disks that aren't in the Mac's own format. Templates are always saved in this form
- `.lhzd` belongs to the later program Live Home 3D. The maker registered it in 2022 as a ZIP archive. Older versions of that program wrote a folder with files instead

## What opens it

| Program | What it does |
|---|---|
| Live Interior 3D (macOS, Windows) | the program itself |

The program was not run for this page.

## Documentation

- [User's manual of Live Interior 3D Pro](http://belightsoft.com/resources/LI3DProUsersManual.pdf), version 2: the two ways to save a project
- [Registration of the type `application/vnd.belightsoft.lhzd+zip`](https://www.iana.org/assignments/media-types/application/vnd.belightsoft.lhzd+zip) at IANA
- [User's manual of October 2014](https://archive.org/details/manualzilla-id-5911215) at the Internet Archive: the same two ways to save, and templates

## Samples

None recorded yet.

## Original software

- [Live Interior 3D Free for Windows 8.1](https://archive.org/details/LiveInterior3DFreeWinStore) (2014). A list of the package shows only the program, no example projects
- [Live Interior 3D Pro for Windows 8.1](https://archive.org/details/LiveInterior3DProWinRT) (2014). None of these programs was opened for this page

## Related formats

None known.

## Technical specification

The manual says that all materials used are saved in the project, and that the bundle has a preview inside for the Quick Look function of the Mac. What the files in it are called and how they are built isn't described.

## Open questions and notes

- See whether `.lizd` is a ZIP archive too

## Sources

- The date: [Live Interior 3D Free](https://archive.org/details/LiveInterior3DFreeWinStore)
- [User's manual of Live Interior 3D Pro](http://belightsoft.com/resources/LI3DProUsersManual.pdf)
- [Registration of the type `application/vnd.belightsoft.lhzd+zip`](https://www.iana.org/assignments/media-types/application/vnd.belightsoft.lhzd+zip)
- [User's manual, October 2014](https://archive.org/details/manualzilla-id-5911215)
- [Live Interior 3D Pro for Windows](https://archive.org/details/LiveInterior3DProWinRT)
