---
id: calera-toshiba-tagged-fax
name: "Calera / Toshiba tagged fax"
also_known_as: ["TDFI"]
kinds: ["fax or scanned page"]
extensions: ["fax", "001"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Calera / Toshiba tagged fax

Fax documents in several files: one `.fax` file for the document, and one file for each page, numbered `.001`, `.002` and so on. The name links it to Calera Recognition Systems, a maker of programs that turn scans into text, and to Toshiba; nothing more was found about its origin.

## How to recognise it

All the files start with the text `TDFI` and the bytes `10 00 01`, then zeros.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [WordScan Plus](https://archive.org/details/wordscan-plus), by Calera: a lead only. Whether it writes this format isn't known, and it was not opened

## Related formats

- [Calera PDA](../c/calera-pda.md): another format with Calera's name

## Technical specification

Not written yet.

## Open questions and notes

- One document is a set of files.
- Calera's [WordScan User's Guide](https://archive.org/details/wordscan-users-guide) of 1990 names several fax boards whose files it reads, but neither Toshiba nor this format.
- Calera announced TopScan, a program for its own scanners CDP 6000 and CDP 9000, for November 1989. It is a second candidate.

## Sources

- Date: no source
- [WordScan User's Guide](https://archive.org/details/wordscan-users-guide), Calera, 1990
- [MacWEEK, 24 October 1989](https://archive.org/details/mac-week-v-3-n-38), on TopScan
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Calera/Toshiba Tagged Document Format`
