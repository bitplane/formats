---
id: brilliantphoto-thumbnails
name: "BrilliantPhoto database (BPTHUMBDATA)"
also_known_as: ["BPTHUMBDATA"]
kinds: ["document, catalogue or container"]
extensions: ["bpthumbdata"]
mime_types: []
platforms: ["Windows"]
developers: ["Brilliant Labs"]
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

# BrilliantPhoto database (BPTHUMBDATA)

A file in which BrilliantPhoto, a program for sorting digital photos, keeps data on the pictures. The ending suggests thumbnails.

## How to recognise it

Only the ending is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BrilliantPhoto (Windows) | the program itself. It sorts photos by subject, place, event, keyword and rating |
| Konvertor (Windows, closed) | reads the file, by its own list |

None of the programs was run for this page.

## Documentation

No description of the bytes was found.

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

None recorded yet.

## Original software

- [BrilliantPhoto](https://archive.org/details/tucows_333191_BrilliantPhoto) (2004) for Windows. The package was not unpacked for this page.

## Related formats

None known.

## Technical specification

The bytes aren't described anywhere that was found.

## Open questions and notes

- Index a folder of photos and look at the first bytes. Small pictures are often stored as JPEG, so look for the bytes `FF D8 FF`

## Sources

- The date: [BrilliantPhoto](https://archive.org/details/tucows_333191_BrilliantPhoto)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
