---
id: photomeister-cache
name: "PhotoMeister cache (PTC, THB)"
also_known_as: ["PTC", "THB"]
kinds: ["document, catalogue or container"]
extensions: ["ptc", "thb"]
mime_types: []
platforms: ["Windows"]
developers: ["Paessler"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the program's entry at a download site"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# PhotoMeister cache (PTC, THB)

Files that PhotoMeister, a program for digital photos and albums, keeps for itself. Konvertor's list calls `.ptc` the cache. It names `.thb` only as a file of PhotoMeister. The letters suggest thumbnails, but no source says so.

## How to recognise it

Only the endings are known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PhotoMeister (Windows) | the program itself |
| Konvertor (Windows, closed) | reads both files, by its own list |

None of the programs was run for this page.

## Documentation

No description was found.

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names both files
- [PhotoMeister](https://web.archive.org/web/20041216095519/http://www.photomeister.com:80/), the maker's page of December 2004

## Samples

None recorded yet.

## Original software

- [PhotoMeister Professional 2](https://archive.org/details/tucows_271540_PhotoMeister_Professional) (2004) for Windows. The package was not unpacked for this page.

## Related formats

None known.

## Technical specification

The bytes aren't described anywhere that was found.

## Open questions and notes

- [Kinupix skins](../k/kinupix-skin.md) also end in `.thb`
- Open a folder of pictures in the program and look at the two files. Small pictures are often stored as JPEG, so look for the bytes `FF D8 FF`

## Sources

- The date: [PhotoMeister Professional](https://archive.org/details/tucows_271540_PhotoMeister_Professional)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [PhotoMeister](https://web.archive.org/web/20041216095519/http://www.photomeister.com:80/)
