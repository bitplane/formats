---
id: easy-cut-studio-project
name: "Easy Cut Studio project"
also_known_as: ["Sure Cuts A Lot project"]
kinds: ["vector"]
extensions: ["scut", "ecs5"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["EasyCutStudio.com"]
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

# Easy Cut Studio project

Project file of Easy Cut Studio, a program that makes signs and drives vinyl cutters. TrID says that the program was called Sure Cuts A Lot before.

## How to recognise it

The file is text that starts with `<xml version="1.0">`, without the question marks that XML should have. The word `SURE_CUTS_ALOT` with a version number follows. This is from the TrID definition, which was made from 12 files. The extension is `.scut`.

Files of version 5 have the extension `.ecs5`. They start with `<xml version="1.0" encoding="UTF-8">`, then a new line and `<sure_cuts_alot version_major="5"`. TrID made this definition from 4 files.

## Versions and variants

- `.scut`
- `.ecs5`: Easy Cut Studio 5

## What opens it

| Program | What it does |
|---|---|
| [Easy Cut Studio](http://www.easycutstudio.com/) | the program itself, version 6, for Windows XP to 11 and Mac OS X 10.12 or later |

## Documentation

- [Easy Cut Studio](http://www.easycutstudio.com/): what the program does and where it runs
- [TrID: Easy Cut Studio project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/scut.trid.xml): the first bytes and words in the file
- [Easy Cut Studio 5 manual](https://www.easycutstudio.com/EasyCutStudioHelp.pdf): projects are saved as `.ecs5`
- [TrID: Easy Cut Studio 5 project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/ecs5.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://www.easycutstudio.com/download.html): trial of version 6, for Windows and macOS

## Related formats

- [Sure Cuts A Lot project](../s/sure-cuts-a-lot.md): files of a program with the former name of this one

## Technical specification

Not described in the sources opened here. The words found by TrID show that it keeps the size of the cutting mat, outlines and shadows.

## Open questions and notes

The copyright line of the site names the maker only as EasyCutStudio.com.

## Sources

- Date: no source
- [Easy Cut Studio](http://www.easycutstudio.com/)
- [TrID: Easy Cut Studio project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/scut.trid.xml)
- [Easy Cut Studio 5 manual](https://www.easycutstudio.com/EasyCutStudioHelp.pdf)
- [TrID: Easy Cut Studio 5 project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/ecs5.trid.xml)
