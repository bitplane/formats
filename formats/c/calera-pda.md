---
id: calera-pda
name: "Calera PDA (Processed Document Architecture)"
also_known_as: ["PDA", "Processed Document Architecture"]
kinds: ["fax or scanned page", "document, catalogue or container"]
extensions: ["pda"]
mime_types: []
platforms: ["Windows"]
developers: ["Calera Recognition Systems"]
first_released: "<=1990"
date_basis: "sourced limit: the copyright year of the WordScan User's Guide"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Calera PDA (Processed Document Architecture)

Text and pictures from a scanned page, in one file. It is the own format of Calera Recognition Systems, whose programs turn scans into text. All of Calera's recognition products could save it, and the page could be opened again later.

## How to recognise it

Only the extension `.pda` is known. No first bytes were found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| WordScan and WordScan Plus (Windows) | save and open the files |
| TextTagger, by IBM | turns PDA files into text with tags for mainframes |

This comes from the makers' documents. No files have been opened to test it.

## Documentation

- [WordScan User's Guide](https://archive.org/details/wordscan-users-guide), Calera, 1990, with an addendum of December 1991: what a PDA file is for
- [Print and View Data Streams](https://archive.org/details/bitsavers_ibminformaitectureGG24393800PrintandViewDataStream_17381000), IBM, December 1993: names PDA files among those that TextTagger takes

Neither describes the layout. No description was found.

## Samples

None recorded yet.

## Original software

- [WordScan Plus](https://archive.org/details/wordscan-plus) by Calera, for Windows, disk images. It was not opened

## Related formats

- [Calera / Toshiba tagged fax](../c/calera-toshiba-tagged-fax.md): another format with Calera's name

## Technical specification

None was found.

## Open questions and notes

- WordScan also saves pictures as TIFF, PCX and DCX, says a report of January 1992.
- Calera was called Palantir before, says [MacWEEK](https://archive.org/details/mac-week-v-3-n-38) of October 1989.

## Sources

- Date: [WordScan User's Guide](https://archive.org/details/wordscan-users-guide), © 1990
- [PC TAP Consumer Report 13](https://archive.org/details/bitsavers_usepapctap13PCTAPUpdate199108_1198066), United States Environmental Protection Agency, August 1991: names PDA as Calera's own format
- [Report ADA451703](https://archive.org/details/DTIC_ADA451703) of the United States Defense Technical Information Center, 21 January 1992
- [Print and View Data Streams](https://archive.org/details/bitsavers_ibminformaitectureGG24393800PrintandViewDataStream_17381000)
