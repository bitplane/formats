---
id: hp-thinkjet-raster
name: "HP ThinkJet raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Hewlett-Packard"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# HP ThinkJet raster

Pictures as sent to the HP ThinkJet, an inkjet printer from 1984. Older HP measuring devices used it to print what was on their screens.

## How to recognise it

No signature. The file is a stream of printer commands that begin with the escape character.

## Versions and variants

The printer's language is PCL 1 (Wikipedia).

## What opens it

| Program | What it does |
|---|---|
| Netpbm `thinkjettopbm` | decodes the picture: a small part of the commands; ignores text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: thinkjettopbm](https://netpbm.sourceforge.net/doc/thinkjettopbm.html)

## Samples

None recorded yet.

## Original software

- HP measuring devices with a printer connection

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): the later form of the language

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Printer_Command_Language>
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html), line 544 line 544
- [Netpbm: thinkjettopbm](https://netpbm.sourceforge.net/doc/thinkjettopbm.html)
