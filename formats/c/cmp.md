---
id: cmp
name: "CMP"
also_known_as: []
kinds: ["raster"]
extensions: ["cmp"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "estimate, with a sourced limit of <=1993"
registry_ids:
  just_solve: "CMP"
  pronom: ["fmt/1336", "fmt/1337"]
  wikidata: []
  loc: []
  dexvert: ["cmp"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# CMP

CMP Image Compression from LEADTools. LEADTools proprietary image compression format. Related formats [.CMW](https://fileformats.archiveteam.org/wiki/CMW_(LEADTOOLS)), [.ABC](../a/abc-leadtools.md)

## How to recognise it

- 8 & 24 bit files header begin with ASCII "`LEAD`"
- 1-bit file header begins with ASCII "`LTRI`"

Names other tools give it: `LEADTools CMP Image Compressed bitmap`, `LEADToolsCompressed Image`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| LEADTools Lead 1Bit Compressed Image | not given | [fmt/1336](https://pronom.nationalarchives.gov.uk/fmt/1336) |
| LEADToolsCompressed Image | not given | [fmt/1337](https://pronom.nationalarchives.gov.uk/fmt/1337) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| LEADTOOLS SDK (commercial) | needs a closed or Windows-only part: proprietary compression |
| leadecom (run by dexvert, dos) | original program |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [LEADTools Demo software circa 1993, includes samples](https://archive.org/details/JPEG35_ZIP)

## Documentation

- Notes: none found; PRONOM fmt/1336 and fmt/1337 have signatures

### More links

- [Wikipedia](https://en.wikipedia.org/wiki/LEAD_Technologies)
- [CMP Image Compression SDK Technology](https://www.leadtools.com/sdk/compression/cmp)
- [LEADTools list of supported formats](https://www.leadtools.com/help/leadtools/v20/dh/to/file-formats.html)

## Samples

- <https://archive.org/details/EXGOURMET> → *.CMP
- [dexvert samples: cmp](https://sembiance.com/fileFormatSamples/image/cmp/)

## Original software

- LEADCOMP and LEADECOM; DOS; full program
- Where: leadecom also sits in dexvert's repository, and LEADTOOLS demos of 1993 and 1994 are on archive.org; leadecom (DOS decompressor), used by dexvert
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Format

Two types of CMP Files. 
- 8-bit & 24bit CMP
- 1-bit CMP

## Open questions and notes

- Other work: PNGCrushCS open issue #563 (LEADTOOLS CMP (LEAD compressed image))

## Sources

- Date: <https://archive.org/details/JPEG35_ZIP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CMP), CC0
- <https://pronom.nationalarchives.gov.uk/fmt/1336>
- [dexvert: `src/format/image/cmp.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cmp.js)
- <https://archive.org/details/JPEG35_ZIP>
- [dexvert: `dos/LEADTOOL`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/LEADTOOL)
