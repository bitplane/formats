---
id: ansi-381
name: "ANSI 381"
also_known_as: ["INCITS 381", "FIR"]
kinds: ["scientific or geospatial"]
extensions: ["firpiv", "fir"]
mime_types: []
platforms: []
developers: ["INCITS"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "ANSI 381"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# ANSI 381

ANSI 381, AKA INCITS 381, is a raster graphics format for storing images of fingerprints (source: <https://ucr.fbi.gov/fingerprints_biometrics/biometric-center-of-excellence/files/fingerprint-recognition.pdf>, p. 8). It is produced by the American National Standards Institute, and the InterNational Committee for Information Technology Standards, giving its name. It apparently just consists of a header and uncompressed greyscale image data. (source: <https://sourceforge.net/p/sourceafis/discussion/1051112/thread/478dd94d/>)

## How to recognise it

The file starts with `FIR` and a zero byte (`46 49 52 00`), then the version `010` and a zero byte.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| INCITS 381-2004 | 2004 | First edition; version text `010` | [BiomDI](https://github.com/usnistgov/biomdi/blob/acf76a030b0193faafb55fb469b27741b6aa8874/fingerimage/src/include/fir.h) |
| ISO/IEC 19794-4 | 2004 | The international version, with a header of 32 bytes in place of 36 | as above |

## What opens it

| Program | What it does |
|---|---|
| BiomDI | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [BiomDI](https://www.nist.gov/services-resources/software/biomdi-software-tools-supporting-standard-biometric-data-interchange)
- [fingerprint-ruby](https://github.com/keyme/fingerprint-ruby) ([Ruby](https://fileformats.archiveteam.org/wiki/Ruby) library that actually parses formats with [C](https://fileformats.archiveteam.org/wiki/C))

## Documentation

- [Official specification](https://webstore.ansi.org/Standards/INCITS/ANSIINCITS3812004) (Paid)

### More links

- [Windows Biometric Framework and images in ANSI-INCITS 381 interchange format...](https://sourceforge.net/p/sourceafis/discussion/1051112/thread/478dd94d/) (Contains a short description of the format)
- [Overview ofANSI INCITS Fingerprint Standards on Data Interchange Format](https://www.hsdl.org/?view&did=464492)
- [INCITS Announces the Approval of Five Biometric Data Interchange Format Standards](https://www.incits.org/news-events/press-releases/incits-announces-the-approval-of-five-biometric-data-interchange-format-standards)
- [What is the fingerprint template format](https://stackoverflow.com/questions/42103773/what-is-fingerprint-template-format) (not checked: the site refuses automated readers)

## Samples

- <https://www.nist.gov/document/incitssds-firpiv02-07targz> and <https://www.nist.gov/document/incitssds-firpiv14targz>: NIST samples, from <https://www.nist.gov/itl/iad/image-group/resources/incits-standardized-biometric-data> (in a [tar](https://fileformats.archiveteam.org/wiki/tar)/[gzip](https://fileformats.archiveteam.org/wiki/gzip) archive)

## Original software

None recorded yet.

## Related formats

- [ANSI 378](https://fileformats.archiveteam.org/wiki/ANSI_378)
- [ISO 19794-2](https://fileformats.archiveteam.org/wiki/ISO_19794-2)
- [WSQ](../w/wsq.md)

## Technical specification

From NIST's BiomDI source, which is in the public domain. The file has a 36-byte header:

- `FIR` + 0 and `010` + 0 (4 bytes each), length of the whole record (6)
- maker and type of the software (2 each), the number of the scanner together with a few high bits for its compliance (2), quality level of the scan (2)
- number of pictures (1), unit of the resolution: 1 inch, 2 centimetre (1)
- resolution of the scan and of the picture, across and down (2 each)
- bits per pixel (1), kind of compression (1), reserved (2)

Then, for each picture, a 14-byte header: length (4), which finger or palm (1), number of views, this view, quality, kind of print (1 each), width and height (2 each), reserved (1). The picture data follows.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ANSI_381>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ANSI_381), CC0
- <https://www.nist.gov/services-resources/software/biomdi-software-tools-supporting-standard-biometric-data-interchange>
- [BiomDI: `fir.h`](https://github.com/usnistgov/biomdi/blob/acf76a030b0193faafb55fb469b27741b6aa8874/fingerimage/src/include/fir.h)
