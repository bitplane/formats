---
id: i3-fax
name: "I3 fax (I3F)"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["i3f"]
mime_types: []
platforms: []
developers: ["Interactive Intelligence"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "documentation", "samples", "original software", "platform"]
---

# I3 fax (I3F)

Faxes in the file format of Interactive Intelligence. TrID calls the format proprietary.

## How to recognise it

An OLE compound file: it starts with the bytes D0 CF 11 E0 A1 B1 1A E1. Inside are streams named `Page Stream List`, `Page Images` and `00000000.TIF`. By a TrID definition made from 8 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Nothing found | the only source is the TrID definition |

## Documentation

- [TrID: `i3f`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/i3f.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The maker's site was looked at in the web archive, where no file of the program is listed.

## Related formats

None known.

## Technical specification

No description was found. Only the first bytes are known.

## Open questions and notes

- The names of the streams suggest one TIFF picture for each page. No file was looked at.
- TrID stores the names in capitals; how they are written in the file may differ.
- This page rests on TrID alone. Searches in public source code and in the software collections of archive.org gave no description.

## Sources

- Date: no source
- [TrID: `i3f`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/i3f.trid.xml)
