---
id: computereyes-snip
name: "ComputerEyes Snip"
also_known_as: ["SNP"]
kinds: ["animation"]
extensions: ["snp"]
mime_types: []
platforms: ["DOS"]
developers: ["Digital Vision"]
first_released: "<=1993"
date_basis: "sourced limit: the files are of 8 March 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# ComputerEyes Snip

Short films without sound, recorded with ComputerEyes/RT, a card for DOS computers that takes pictures from a video signal. The format is made for playing fast on slow computers.

## How to recognise it

There is no mark at the start. Three checks can be made. The table of offsets at 784 has one entry more than the number of pictures at offset 2, and its first entry points right behind the table. The palette has no value above 63.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ComputerEyes/RT (DOS, closed) | makes and shows the films |
| Cinemaker (DOS, closed) | shipped with the description in the archive below; not opened |

## Documentation

- [ComputerEyes "Snip" File Format](https://archive.org/details/CINEMKER_ZIP), the maker's full description, `SNIPSPEC.DOC` in the archive

## Samples

None recorded yet.

## Original software

- [Cinemaker for ComputerEyes/RT](https://archive.org/details/CINEMKER_ZIP) (1993) at the Internet Archive, with the description

Its texts were read for this page. The programs were not run.

## Related formats

None known.

## Technical specification

From the maker's description. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version of the software |
| 2 | 2 | number of pictures |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | reserved |
| 10 | 2 | time between two pictures, in 1/18 of a second |
| 12 | 4 | reserved |
| 16 | 768 | palette: 256 colours of red, green and blue, 0 to 63 |
| 784 | 4 for each picture, and 4 more | offset of each picture from the start of the file. The extra one marks the end of the last picture |

The pictures follow. Each is a chain of bytes that starts at the upper left pixel and goes on row by row. It can run over the end of a row:

| Byte | Meaning |
|---|---|
| 0 | end of the picture |
| 1 to 63 | leave so many pixels as they were in the picture before |
| 64 to 255 | one pixel with this colour |

So the pictures use only the colours 64 to 255. The first picture normally has all its pixels, the later ones only what changes.

## Open questions and notes

- No `.snp` file was found to test this with

## Sources

- Date: [the archived copy](https://archive.org/details/CINEMKER_ZIP)
