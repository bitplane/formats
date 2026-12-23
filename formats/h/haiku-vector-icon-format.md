---
id: haiku-vector-icon-format
name: "Haiku Vector Icon Format"
also_known_as: []
kinds: ["vector"]
extensions: ["hvif"]
mime_types: []
platforms: ["Haiku"]
developers: ["Stephan Aßmus"]
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "Haiku Vector Icon Format"
  pronom: ["fmt/1791"]
  wikidata: []
  loc: []
  dexvert: ["hvif"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Haiku Vector Icon Format

HVIF is the icon format of the Haiku operating system. The icons are drawings, not pixels, and are made to take very little space.

## How to recognise it

Extension `.hvif`. Files begin with `ncif` (TrID, from 2 files). PRONOM: [fmt/1791](https://pronom.nationalarchives.gov.uk/fmt/1791).

Names other tools give it: `Haiku Vector Icon Format`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Icon-O-Matic, in Haiku | original program: reads and writes |
| abydos | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Icon-O-Matic guide](https://www.haiku-os.org/docs/userguide/en/applications/icon-o-matic.html)

## Samples

- Encoded icons can be found in the .rdef files in the [Haiku source code](https://cgit.haiku-os.org/haiku/tree/). For example: [AboutSystem.rdef](https://cgit.haiku-os.org/haiku/tree/src/apps/aboutsystem/AboutSystem.rdef).
- [dexvert samples: hvif](https://sembiance.com/fileFormatSamples/image/hvif/)

## Original software

- Icon-O-Matic, part of [Haiku](https://www.haiku-os.org/), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Haiku_Vector_Icon_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Haiku_Vector_Icon_Format), CC0
- [abydos' format list](http://snisurset.net/code/abydos/), line 109
- Date: [Wikipedia: Haiku (operating system)](https://en.wikipedia.org/wiki/Haiku_%28operating_system%29) (July 2006)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Haiku Vector Icon Format)
