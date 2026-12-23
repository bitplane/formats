---
id: ecchi-image
name: "Ecchi image"
also_known_as: []
kinds: ["raster"]
extensions: ["ecc"]
mime_types: []
platforms: ["DOS", "Amiga"]
developers: []
first_released: "<=1997"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ecchi"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Ecchi image

ECC is a format for animated pictures, used for adult anime. An animated file holds a series of whole PNG pictures.

## How to recognise it

Files begin with `ECCH`, then a 2-byte version number, `01 00` or `02 00`. Still pictures with the extension `.ecc` are plain PNG files.

Names other tools give it: `Ecchi :ecc:`, `Ecchi ECC animation`.

## Versions and variants

Version numbers 1 and 2 are known. What differs was not found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | partial: a forum user reported it "could not open most files in that format" |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [ArchiveTeam wiki: ECC (Ecchi)](https://fileformats.archiveteam.org/wiki/ECC_(Ecchi))
- [XnView forum, 2009](https://newsgroup.xnview.com/viewtopic.php?p=74095): says what is inside the files

## Samples

- [dexvert samples: ecchi](https://sembiance.com/fileFormatSamples/image/ecchi/)
- each beginning "ECCH" and holding two whole PNG pictures

## Original software

- ECCHI ViEWER 2.00 beta 3 (`eccview`), DOS; on the "MACD 4" CD, according to the ArchiveTeam wiki; only shows the files
- eccview 2.0, Amiga; only shows the files

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- <https://newsgroup.xnview.com/viewtopic.php?p=74095>
- Date: [ArchiveTeam wiki: ECC (Ecchi)](https://fileformats.archiveteam.org/wiki/ECC_(Ecchi)), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Ecchi ECC animation)
