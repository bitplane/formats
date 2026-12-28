---
id: cmp
name: "CMP"
also_known_as: ["LEAD CMP"]
kinds: ["raster"]
extensions: ["cmp"]
mime_types: []
platforms: []
developers: ["LEAD Technologies"]
first_released: "~1991"
date_basis: "estimate, with a sourced limit of <=1993"
registry_ids:
  just_solve: "CMP"
  pronom: ["fmt/1336", "fmt/1337"]
  wikidata: []
  loc: []
  dexvert: ["cmp"]
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# CMP

A packed picture format by LEAD Technologies, which makes programming tools for pictures under the name LEADTOOLS.

## How to recognise it

- 8 and 24 bits: the files start with `LEAD` or `Lead`, followed by `00`
- 1 bit: the files start `4C 54 52 49 01 00` (`LTRI`)

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 bit | not found | Black and white | [fmt/1336](https://pronom.nationalarchives.gov.uk/fmt/1336) |
| 8 and 24 bits | not found | Grey and colour | [fmt/1337](https://pronom.nationalarchives.gov.uk/fmt/1337) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| LEADTOOLS SDK (commercial) | needs a closed or Windows-only part: proprietary compression |
| leadecom (run by dexvert, dos) | original program |

This comes from an independent secondary source. No files have been opened to test it.

### From the ArchiveTeam wiki

- [LEADTools Demo software circa 1993, includes samples](https://archive.org/details/JPEG35_ZIP)

## Documentation

- [LEAD: the CMP format](https://www.leadtools.com/sdk/compression/cmp), without a layout
- [PRONOM: fmt/1336](https://pronom.nationalarchives.gov.uk/fmt/1336) and [fmt/1337](https://pronom.nationalarchives.gov.uk/fmt/1337)

### More links

- [CMP Image Compression SDK Technology](https://www.leadtools.com/sdk/compression/cmp)

## Samples

- <https://archive.org/details/EXGOURMET> → *.CMP
- [dexvert samples: cmp](https://sembiance.com/fileFormatSamples/image/cmp/)
- Two `.CMP` files in the [LEADTOOLS demo of 1993](https://archive.org/details/JPEG35_ZIP). One is `GIRL.CMP`

## Original software

- LEADCOMP and LEADECOM, programs for DOS that pack and unpack the files. [LEADECOM](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/LEADTOOL) is kept by dexvert
- [LEADTOOLS demo of 1993](https://archive.org/details/JPEG35_ZIP)

## Related formats

- [ABC](../a/abc-leadtools.md): another format by LEAD

## Technical specification

What the ArchiveTeam wiki says:

### File Format

Two types of CMP Files. 
- 8-bit & 24bit CMP
- 1-bit CMP

## Open questions and notes

- No description of the layout was found on the maker's site or the wiki.

## Sources

- Date: [Leadtools demo](https://archive.org/details/JPEG35_ZIP) (1993)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CMP), CC0
- <https://pronom.nationalarchives.gov.uk/fmt/1336>
- [dexvert: `src/format/image/cmp.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cmp.js)
- [dexvert: `dos/LEADTOOL`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/LEADTOOL)
