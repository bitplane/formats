---
id: label-designer-plus
name: "Label Designer Plus DELUXE label"
also_known_as: ["LDP", "CCT"]
kinds: ["vector"]
extensions: ["ldp", "cct"]
mime_types: []
platforms: ["Windows"]
developers: ["CAM Development"]
first_released: "<=2000"
date_basis: "sourced limit: version 2000.2 of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Label Designer Plus DELUXE label

Labels for addresses, CDs, tapes and disks, and envelopes, cards and signs, made with Label Designer Plus DELUXE for Windows.

## How to recognise it

Only the ending of the labels is known. Templates (`.cct`) start with the bytes `BC 02 00 00` and have `4{` at offset 6.

## Versions and variants

The program has labels (`.ldp`) and ready-made templates (`.cct`). Whether the two are built alike isn't known.

## What opens it

| Program | What it does |
|---|---|
| Label Designer Plus DELUXE (Windows) | the program itself |

The program was not run for this page.

## Documentation

No description was found. The ending `.ldp` comes from lists of file endings, not from the maker.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cct-labdes.trid.xml) of the templates, made from 14 files

## Samples

None recorded yet.

## Original software

- [Label & Envelope Designer Plus 2000.2](https://archive.org/details/ldp20002_zip) (2000) for Windows. The package was not unpacked for this page.
- [Label & Envelope Designer Plus 2000.4](https://archive.org/details/ldp20004_zip) (2000) for Windows. The package holds only installers
- [Label Designer Plus DELUXE](https://archive.org/details/tucows_198999_Label_Designer_Plus_DELUXE) (2004) for Windows. The package was not unpacked for this page.
- [Maker's page](https://web.archive.org/web/20050101091822/http://www.camdevelopment.com:80/) of January 2005, in the Wayback Machine

## Related formats

- [Business Card Designer Plus](../b/business-card-designer-plus.md): business cards from the same maker

## Technical specification

The bytes after the start aren't described anywhere that was found. BC 02 hex is 700 when the low byte comes first. In fonts of Windows this is the number for bold letters, so a template perhaps begins with a font.

## Open questions and notes

- Compare a template with a label

## Sources

- The date: [Label & Envelope Designer Plus 2000.2](https://archive.org/details/ldp20002_zip)
- [Label Designer Plus DELUXE](https://archive.org/details/tucows_198999_Label_Designer_Plus_DELUXE)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cct-labdes.trid.xml)
