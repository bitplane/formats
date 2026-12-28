---
id: whereisit-catalog
name: "WhereIsIt catalogue"
also_known_as: ["CTF"]
kinds: ["document, catalogue or container"]
extensions: ["ctf"]
mime_types: []
platforms: ["Windows"]
developers: ["Robert Galle"]
first_released: "<=1998"
date_basis: "sourced limit: version 1.01, 19 January 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering"]
---

# WhereIsIt catalogue

The catalogue of WhereIsIt, a program that remembers what is on a collection of discs and disks. It is listed here because it can hold a small preview picture for each file.

## How to recognise it

Version 3 starts with the text `Catalog 3.00` and a zero byte.

## Versions and variants

Only the start of version 3 is known. How older versions of the program mark their files isn't known.

## What opens it

| Program | What it does |
|---|---|
| WhereIsIt (Windows) | the program itself |
| Konvertor (Windows, closed) | reads the file, by its own list |

None of the programs was run for this page.

## Documentation

No description of the bytes was found.

- [Quick user manual](https://archive.org/details/manualzilla-id-5922995) by Robert Galle, for version 3: what a catalogue holds
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/ctf.trid.xml), made from 10 files
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

None recorded yet.

## Original software

- [WhereIsIt 2.16](https://archive.org/details/where216_zip) (2000) for Windows. The package was not unpacked for this page.
- [A collection of versions](https://archive.org/details/whereisit_releases) for Windows. It was not unpacked for this page
- [WhereIsIt 2.12](https://archive.org/details/where212_zip) (September 1999)
- [WhereIsIt 2.16a](https://archive.org/details/wii216a_zip) (March 2000)

The last two were not opened for this page either.

## Related formats

None known.

## Technical specification

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `Catalog 3.00`, `00` | mark and version |
| 14, 17, 19, 21, 27, 29, 31, 39, 53 | `00` | the same in all files TrID's definition was made from |

The manual says what is in the file. One catalogue is one file. It holds the names of files and folders of any number of disks. Each entry can have a description of up to 32 KB, a small preview picture, categories and flags. About 30,000 files need 1 MB.

## Open questions and notes

- See how the preview pictures are packed

## Sources

- The date: `where101.zip` in the [list of the CICA disc](http://cd.textfiles.com/cica32/disk1/00GLOBAL.TXT)
- [Quick user manual](https://archive.org/details/manualzilla-id-5922995)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/ctf.trid.xml)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
