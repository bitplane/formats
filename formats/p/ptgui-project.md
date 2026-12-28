---
id: ptgui-project
name: "PTGui project"
also_known_as: ["PTGui script"]
kinds: ["document, catalogue or container"]
extensions: ["pts", "ptgbatch"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["New House Internet Services"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# PTGui project

Project file of PTGui, a program that joins photos into a panorama. It keeps the settings of the panorama and points to the photos. There are two forms: the old one extends the script files of Panorama Tools, and the one since version 11 (June 2018) is JSON.

## How to recognise it

Text files in both forms. The form of version 11 starts with `{`, according to a TrID definition made from 11 files. Files of the old form start with `# ptGui project file`, and those of the old trial version with `# PTGui Trial Project File`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PTGui](https://ptgui.com/) | the program itself; version 11 and later also reads the old projects and can export a project for version 10 |

## Documentation

- [PTGui version history](https://ptgui.com/versionhistory.html): the change of format in version 11.0 of 19 June 2018
- [TrID: PTGui Pro 11 project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts-pro-11.trid.xml): text found in the new form
- [TrID: PTGui project (trial version)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts-trial.trid.xml): the first bytes of the old form
- [TrID: PTGui project (old)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts.trid.xml): the first bytes of the old form

## Samples

None recorded yet.

## Original software

- [PTGui](https://ptgui.com/download.html), the download page of the maker

## Related formats

- [PanoramaStudio project (PAP)](../p/panoramastudio-project.md): project file of another panorama program

## Technical specification

The insides are not described in the sources opened here. The maker says that the old form had grown out of the script files of Panorama Tools, and that new functions no longer fitted into it.

## Open questions and notes

- Still to find out: the inside of the JSON form

The program was not opened for this page.

## Sources

- Date: no source
- [PTGui version history](https://ptgui.com/versionhistory.html)
- [TrID: PTGui Pro 11 project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts-pro-11.trid.xml)
- [TrID: PTGui project (trial version)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pts-trial.trid.xml)
