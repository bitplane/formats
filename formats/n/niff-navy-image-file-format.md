---
id: niff-navy-image-file-format
name: "NIFF (Navy Image File Format)"
also_known_as: []
kinds: ["raster"]
extensions: ["nif", "ct3"]
mime_types: []
platforms: []
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NIFF (Navy Image File Format)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "samples", "original software", "reverse engineering"]
---

# NIFF (Navy Image File Format)

NIFF (Navy Image File Format) is a raster image file format. It is incorporated into the [CALS raster](../c/cals-raster.md) standard as CALS Raster Type 3.

NIFF images are uncompressed, or use [CCITT Group 4](../c/ccitt-group-4.md) compression. As of version 1, only bi-level images are supported.

## How to recognise it

Files begin with signature bytes `49 49 4E 31` (ASCII "`IIN1`").

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

- [MIL-PRF-28002C](http://www.navsea.navy.mil/nswc/carderock/tecinfsys/cal-std/doc/28002c.pdf) Appendix A

- Notes: TIFF-like, uncompressed or Group 4; CALS raster type 3

## Samples

None recorded yet.

## Original software

- Best starting point available: nothing found yet

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Not to be confused with [Notation Interchange File Format](https://fileformats.archiveteam.org/wiki/Notation_Interchange_File_Format), a more common format named NIFF.

### Format

NIFF is a [TIFF](../t/tiff.md)-like format, but it has a different file header, and other differences.

## Open questions and notes

- the search listing for MIL-PRF-28002C says it covers NIFF as Type 3 raster data, appendix A
- the page refused access, so this is not confirmed
- Other work: PNGCrushCS open issue #941 (NIFF (Navy Image File Format, CALS Type 3))

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NIFF_(Navy_Image_File_Format)), CC0
- <https://www.navsea.navy.mil/Portals/103/Documents/NSWC_Carderock/28002c.pdf>
