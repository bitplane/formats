---
id: snagit-capture
name: "Snagit capture (SNAGX, SNAG)"
also_known_as: ["SNAGPROJ"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["snagx", "snag", "snagproj"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["TechSmith"]
first_released: "<=2022"
date_basis: "sourced limit: Snagit 2022, which replaced the older form"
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

# Snagit capture (SNAGX, SNAG)

Pictures of the screen as Snagit keeps them, with arrows, texts and other marks that can still be moved. Snagit is TechSmith's program for screenshots.

## How to recognise it

A `.snagx` file is a ZIP file. A `.snag` file starts with `CB TSCSNAGN`, by TrID's list, and has an OLE compound file at offset 24.

## Versions and variants

| Ending | Used by |
|---|---|
| `.snagx` | Snagit 2022 and later, on Windows and macOS |
| `.snag` | older versions on Windows |
| `.snagproj` | older versions on macOS |

Older versions need the older forms. Newer ones can save in the older form, but the marks of newer tools don't work there.

## What opens it

| Program | What it does |
|---|---|
| Snagit (Windows, macOS; closed) | versions from 2022 turn the older files into `.snagx` |
| any ZIP program | takes the pictures out of a `.snagx` file |

## Documentation

- [Convert previous captures](https://www.techsmith.com/learn/tutorials/snagit/convert-previous-captures/), by TechSmith
- [Version compatibility](https://www.techsmith.com/learn/tutorials/snagit/version-compatibility/), by TechSmith
- [What is in a SNAGX file](https://timeatlas.com/snagx-files-tags/), by a user
- [TrID's definition of the older file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/snag.trid.xml), from 16 files

## Samples

None recorded yet.

## Original software

- [Snagit](https://www.techsmith.com/snagit/), at the maker; it can be tried for 15 days
- [SnagIt](https://archive.org/details/tucows_195062_SnagIt) for Windows, from 2004. It is not known whether it already wrote such files

None of them was opened for this page.

## Related formats

- [TechSmith Screen Capture Codec](../t/techsmith-screen-codec.md): the way in which TechSmith's programs pack films of the screen

## Technical specification

No description by the maker was found. By the user's article, a `.snagx` file holds PNG and JSON files: the capture, a small preview, facts about the capture and its tags.

## Open questions and notes

None recorded yet.

## Sources

- [Convert previous captures](https://www.techsmith.com/learn/tutorials/snagit/convert-previous-captures/)
- [Version compatibility](https://www.techsmith.com/learn/tutorials/snagit/version-compatibility/)
- [What is in a SNAGX file](https://timeatlas.com/snagx-files-tags/)
- [TrID's definition of the older file](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/snag.trid.xml)
