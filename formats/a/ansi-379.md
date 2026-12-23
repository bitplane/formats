---
id: ansi-379
name: "ANSI 379"
also_known_as: ["INCITS 379"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["INCITS"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "ANSI 379"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples"]
---

# ANSI 379

ANSI 379, AKA INCITS 379, is a raster graphics format for storing images of human irises for the purpose of biometric identification. (source: <https://www.incits.org/news-events/press-releases/incits-announces-the-approval-of-five-biometric-data-interchange-format-standards>) It can be compressed or uncompressed, and use rectangular or polar coordinates.

## How to recognise it

Not found. Records of the related ISO/IEC 19794-6 start with `IIR` and a zero byte, by BiomDI's header file; whether INCITS 379 does the same was not confirmed.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| INCITS 379-2004 | 2004 | First edition | [INCITS](https://www.incits.org/news-events/press-releases/incits-announces-the-approval-of-five-biometric-data-interchange-format-standards) |

## What opens it

| Program | What it does |
|---|---|
| BiomDI | partial |

### From the ArchiveTeam wiki

- [Megamatcher](https://neurotechnology.com/download.html#megamatcher_verifinger_verilook_verieye_sdk_trial) (source: <https://neurotechnology.com/cgi-bin/biometric-components.cgi?ref=mm&component=iris-fast-xtr>) (Untested)

## Documentation

- [Official specification](https://webstore.ansi.org/Standards/INCITS/ANSIINCITS3792004) (Paid)

### More links

- [INCITS Announces the Approval of Five Biometric Data Interchange Format Standards](https://www.incits.org/news-events/press-releases/incits-announces-the-approval-of-five-biometric-data-interchange-format-standards)

## Samples

None recorded yet.

## Original software

- BiomDI; any, open source; library; a third party's

## Related formats

- ISO/IEC 19794-6: the international standard for iris pictures, which NIST's BiomDI library supports
- [ANSI 381](../a/ansi-381.md): fingerprint pictures, from the same group of standards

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
- [BiomDI: `iid.h`](https://github.com/usnistgov/biomdi/blob/master/irisimage/src/include/iid.h)
