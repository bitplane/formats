---
id: corelmove
name: "CorelMOVE animation (CMV)"
also_known_as: []
kinds: ["animation"]
extensions: ["cmv mlb"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel", "Motion Works"]
first_released: "~1993"
date_basis: "from Just Solve"
registry_ids:
  just_solve: "CorelMOVE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["corelMOVE"]
opened_by: "library"
status: researched
needs: ["specification"]
---

# CorelMOVE animation (CMV)

Films from CorelMOVE, a program that came with CorelDRAW 4 and 5. It was first sold as PROmotion by Motion Works. `.mlb` files are libraries for the same program.

## How to recognise it

`RIFF` at the start and `cmovDISP` at offset 8

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [CMVParser](http://cmvparser.sourceforge.net/) (C++ library) | reads the parts of a file and draws its pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

## Samples

- [dexvert samples: corelMOVE](https://sembiance.com/fileFormatSamples/video/corelMOVE/)

## Original software

None recorded yet.

## Related formats

- [CorelDRAW](../c/coreldraw.md)
- [CorelSHOW presentation](../c/corelshow.md)

## Technical specification

The files are RIFF files. The layout of the parts wasn't found. The source of CMVParser wasn't read, since its site refuses automated readers.

## Open questions and notes

None recorded yet.

## Sources

- [Just Solve the File Format Problem: CorelMOVE](http://fileformats.archiveteam.org/wiki/CorelMOVE)
