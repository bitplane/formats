---
id: kudos-thumbnail-database
name: "Kudos thumbnail database"
also_known_as: ["KdoS", "KDB", "Kdb2", "KroC"]
kinds: ["catalogue or container"]
extensions: []
mime_types: []
platforms: ["Mac OS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "extension", "samples", "original software"]
---

# Kudos thumbnail database

A list of small pictures that lies on some old CDs for the Macintosh. Each entry has a picture of 120 × 120 pixels and the name of a file.

## How to recognise it

There is no signature in the file itself. The Macintosh knows it by its type: `.KDB`, `Kdb2` or `KroC`. A type of `APPL` with the maker `KdoS` is a program that holds such a list. In a MacBinary file the type stands at offset 65.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | takes the pictures out, from a MacBinary file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/archives/kudosdb.rs`: a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The offsets start at the beginning of the file itself. In a MacBinary file 128 bytes come before it. The file starts with 4 unknown bytes. Then the entries follow up to the end. Each has 16,010 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 20 | unknown |
| 20 | 14,400 | picture: 120 × 120 pixels, one byte each, the top row first, not packed |
| 14,420 | up to 256 | name. It ends at the first byte that isn't a letter, digit or sign |
| | | unknown, up to 16,010 |

The colours are the [usual 256 of the Macintosh](../m/mac-icon-resources.md), in which 0 is white and 255 black.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
