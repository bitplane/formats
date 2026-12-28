---
id: degas-elite-fill-pattern
name: "DEGAS Elite fill pattern"
also_known_as: []
kinds: ["raster"]
extensions: ["fil", "fi1", "fi2"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Tom Hudson", "Batteries Included"]
first_released: "1986"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["software that opens it"]
---

# DEGAS Elite fill pattern

Patterns for filling areas in DEGAS Elite, a paint program for the Atari ST.

## How to recognise it

By the extension and the size. There is no signature.

| Extension | Size in bytes |
|---|---|
| `.fil` | 64 |
| `.fi1` | 160 |
| `.fi2` | 96 |

## Versions and variants

| Extension | Pattern | Used in |
|---|---|---|
| `.fil` | one bit plane: pixels are on or off | all three screen modes; the only kind for the monochrome mode |
| `.fi1` | four bit planes, 16 colours | low resolution |
| `.fi2` | two bit planes, 4 colours | medium resolution |

## What opens it

No open reader was found. The layout is described in the manual of the program.

## Documentation

- [DEGAS Elite manual](https://archive.org/details/degas-elite-integral-solutions) (Batteries Included, 1986), Appendix E, "File Formats and Compression", pages 76 and 77: all three kinds of fill file

## Samples

- [DEGAS Elite disk, folder FILLS](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/FILLS/): `25PERCNT.FIL`, `DIAGONAL.FIL`, `SMILEY.FI1`, `SMILES.FI2` and others

## Original software

- [DEGAS Elite 1.1](https://archive.org/details/degas-elite-v1.1) (1986), Atari ST: an image of the disk
- [Files of a DEGAS Elite disk](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/), unpacked, with the program

Neither was opened for this page.

## Related formats

- [DEGAS image](../d/degas-image.md)
- [DEGAS Elite brush](../d/degas-elite-brush.md)
- [DEGAS Elite icon](../d/degas-elite-icon.md)

## Technical specification

From the manual. A pattern is always 16 by 16 pixels. Numbers are stored as the ST's 68000 processor keeps them, high byte first.

- `.fil`: 16 long words of 4 bytes, one for each row from the top. Only the low word (the last two bytes) counts; a set bit is a pixel that is on. The manual gives the size as 32 bytes, but 16 long words are 64 bytes, and `25PERCNT.FIL` from the program's disk has 64.
- `.fi1`: the colour palette of the ST (16 words, 32 bytes), then four bit planes of 16 words each, 128 bytes. The lowest plane comes first.
- `.fi2`: the same palette, then two bit planes of 16 words each, 64 bytes, the lowest first.

The palette is there so that the program can find the nearest colours when another picture is open. A program can hand the planes to the ST's own call for a user-defined fill, `vsf_udpat`.

## Open questions and notes

None recorded yet.

## Sources

- Layout, sizes and use: [DEGAS Elite manual](https://archive.org/details/degas-elite-integral-solutions)
- <https://archive.org/details/degas-elite-v1.1>

- Date: [Wikipedia: DEGAS (software)](https://en.wikipedia.org/wiki/DEGAS_%28software%29) (DEGAS Elite is from 1986)
- [ArchiveTeam wiki: DEGAS image](https://fileformats.archiveteam.org/wiki/DEGAS_image), which lists the extensions
- <http://cd.textfiles.com/806atari/401-500/438/DEGELITE/FILLS/>
