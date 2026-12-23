---
id: ansi-379
name: "ANSI 379"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "ANSI 379"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "samples", "reverse engineering"]
---

# ANSI 379

ANSI 379, AKA INCITS 379, is a raster graphics format for storing images of human irises for the purpose of biometric identification. (source: <https://www.incits.org/news-events/press-releases/incits-announces-the-approval-of-five-biometric-data-interchange-format-standards)> It can be compressed or uncompressed, and use rectangular or polar coordinates.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| BiomDI | partial |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Megamatcher](https://neurotechnology.com/download.html#megamatcher_verifinger_verilook_verieye_sdk_trial) (source: <https://neurotechnology.com/cgi-bin/biometric-components.cgi?ref=mm&component=iris-fast-xtr)> (Untested)

## Documentation

- [Official specification](https://webstore.ansi.org/Standards/INCITS/ANSIINCITS3792004) (Paid)

### More links

- [INCITS Announces the Approval of Five Biometric Data Interchange Format Standards](https://www.incits.org/news-events/press-releases/incits-announces-the-approval-of-five-biometric-data-interchange-format-standards)

## Samples

None recorded yet.

## Original software

- BiomDI; any, open source; library; a third party's
- Best starting point available: only a viewer or converter
- Remark: reads part of the format

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- BiomDI's iris code is for the sister standard ISO/IEC 19794-6 and validates records
- INCITS 379 itself is not named in its header file

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ANSI_379>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ANSI_379), CC0
- <https://www.nist.gov/services-resources/software/biomdi-software-tools-supporting-standard-biometric-data-interchange>
- <https://github.com/usnistgov/biomdi/tree/master/irisimage>
