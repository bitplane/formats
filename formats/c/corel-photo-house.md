---
id: corel-photo-house
name: "Corel Photo House"
also_known_as: []
kinds: ["raster"]
extensions: ["cps"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "Corel Photo House"
  pronom: ["fmt/1422"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Corel Photo House

Pictures from Corel Photo House, a photo editor and paint program that came with Corel Print House and Corel Print Office.

## How to recognise it

The files are Microsoft Compound Files, a kind of file that holds others. PRONOM can tell them by what is inside, but does not publish how. TrID looks for `D0 CF 11 E0 A1 B1 1A E1` at the start and entries with the names `Thumbnail`, `Header` and `CGOContents` in the list of files inside. It learned that from 12 files.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Photo House 1 and 2 | 1997 | Did not use `.cps`, by the wiki's account of 2.1 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Photo_House), [Print House 2 disc](https://archive.org/details/ph-4-class) |
| Photo House 3 | not found | First with `.cps`; came with Print House Magic 4 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Photo_House) |
| Photo House 5 | 2000 | Came with Print Office 2000 | as above |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Corel Photo House | original program: "not supported by Paint Shop Pro or Corel Photo-Paint" |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [PRONOM: fmt/1422](https://pronom.nationalarchives.gov.uk/fmt/1422)

### More links

- [Corel Print Office Limited Edition (Corel)(25PRP0ENG2K)(2000)](https://archive.org/details/Corel_Print_Office_Limited_Edition_Corel_25PRP0ENG2K_2000) (CD image from archive.org) - Includes Photo House 5 (Setup/Win/Common/Programs/photohse.exe)
- [Corel Photo House](https://en.wikipedia.org/wiki/Corel_Photo_House)

## Samples

None recorded yet.

## Original software

- [Corel Photo House 1.0](https://archive.org/details/ph-4-class) (1997), on the Dutch disc of Print House 2
- [Corel Print Office](https://archive.org/details/Corel_Print_Office_Limited_Edition_Corel_25PRP0ENG2K_2000) (2000), with Photo House 5
- [Corel Print Office 2000](https://archive.org/details/corelprintoffice2000cd2of3), the full version: `photohse.exe` of August 1999 on the first disc, in `Setup/Win/Common/Programs`
- [Corel Print House Magic 4](https://archive.org/details/printhm4c02) (1999), which came with Photo House 3 by the wiki's account

None of them was opened for this page.

## Related formats

- [Corel Photo-Paint](../c/corel-photo-paint-image.md): Corel's larger photo editor, which cannot open these files

## Technical specification

Not written yet.

## Open questions and notes

- The date is that of Photo House 1.0. The wiki says `.cps` came later, with version 3, so the format is probably somewhat younger.
- No `.cps` file is on the discs of Print Office 2000 and Print House Magic 4 that were looked through.

## Sources

- Date: <https://archive.org/details/ph-4-class>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Photo_House), CC0
- <https://en.wikipedia.org/wiki/Corel_Photo_House>
- <https://pronom.nationalarchives.gov.uk/fmt/1422>
- <https://archive.org/details/ph-4-class>
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- File list of the first disc of [Corel Print Office 2000](https://archive.org/details/corelprintoffice2000cd2of3)
