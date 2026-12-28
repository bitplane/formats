---
id: iris-showcase
name: "IRIS Showcase presentation"
also_known_as: ["Showcase drawing", "IRIS Showcase file"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["showcase", "sc"]
mime_types: []
platforms: ["IRIX"]
developers: ["Silicon Graphics"]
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
needs: ["date", "documentation", "reverse engineering"]
---

# IRIS Showcase presentation

Drawings and slide shows of IRIS Showcase, the presentation program that came with Silicon Graphics workstations. A page can hold text, drawings, pictures, sound and 3D objects that can be turned.

## How to recognise it

By TrID's list, made from 23 files, the file starts with `SCFM` and then the byte 03. The text `pattern` stands at offset 20. These texts come later:

- `This file created by IRIS Showcase`
- `CURRENT ITEM NUMBER` and `CURRENT PAGE NUMBER`
- `SLIDE SHOW SCRIPT`, `STARTING SCRIPT` and `ENDING SCRIPT`
- `VERSION STRING`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IRIS Showcase (IRIX, closed) | the program itself |

## Documentation

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sc.trid.xml), from 23 files
- [Showcase](https://sites.cc.gatech.edu/scivis/userguide/resources/software/showcase.html) in a university's guide for its workstations: what the program can do
- [IRIS Showcase User's Guide](https://techpubs.jurassic.nl/library/manuals/1000/007-1303-090/sgi_html/index.html), document 007-1303 of Silicon Graphics (not checked: the site refuses automated readers)

## Samples

- [dexvert samples: irisShowcase](https://sembiance.com/fileFormatSamples/document/irisShowcase/), such as `Laguna_flybox_template.sc` (24,960 bytes), `misc3` (42,900 bytes) and `blix.showcase` (639,427 bytes)

## Original software

- [Desktop Special Edition 1.0 for Support Customers](https://archive.org/details/desktop-special-edition-1.0-for-support-customers) (September 1995, IRIX 5.3 or 6.1): the item names Showcase 3.3.2
- [Desktop Special Edition 1.1](https://archive.org/details/SGIDesktopSpecialEdition11) (1995); whether it has Showcase was not checked

By the university's guide the program came with every Silicon Graphics workstation, at the time of IRIX 5.2.

## Related formats

- [Showcase 3D object (SGO)](../s/showcase-sgo.md): the 3D objects that the same program uses
- [Open Inventor scene](../o/open-inventor.md): another way of Silicon Graphics to store 3D scenes

## Technical specification

The layout isn't known. TrID calls the files it knows version 3, and the byte after `SCFM` is 3 in all of them.

## Open questions and notes

- The guide's appendix on file formats describes the 3D object of [Showcase 3D object (SGO)](../s/showcase-sgo.md). Whether the guide also describes this file wasn't found out.

## Sources

- Date: no source
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sc.trid.xml)
- [Showcase](https://sites.cc.gatech.edu/scivis/userguide/resources/software/showcase.html)
- [Desktop Special Edition 1.0](https://archive.org/details/desktop-special-edition-1.0-for-support-customers)
