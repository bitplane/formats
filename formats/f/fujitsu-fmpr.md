---
id: fujitsu-fmpr
name: "Fujitsu FMPR printer raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Fujitsu"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "software that opens it", "second reader"]
---

# Fujitsu FMPR printer raster

Print data of Fujitsu's FMPR dot matrix printers for the Japanese market, with 24 pins. The file is the list of commands that the printer gets: bands of 24 rows, stored column by column.

## How to recognise it

There is no fixed signature. The pictures are in commands of the form `ESC Q`, digits, a space and `W`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| No program that shows the data was found. [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevfmpr.c) | writes it (device `fmpr`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevfmpr.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevfmpr.c): the driver
- [Fujitsu catalogue of printers](https://archive.org/details/manualzilla-id-6550886) of the XL and FMPR series, in Japanese: the machines, without the commands

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FMLBP (Fujitsu laser printers)](../f/fujitsu-fmlbp.md): Fujitsu's laser printers
- [Star JJ-100 printer raster](../s/star-jj-100.md): another Japanese printer with columns of dots

## Technical specification

From Ghostscript's driver. No second reader was found. Numbers are digits.

| Command | Meaning |
|---|---|
| `ESC c` | reset |
| ``ESC Q1 ` `` | sent at the start; meaning not given |
| `ESC [24;18 G` | sent at the start; it probably sets the line spacing |
| `ESC [n a` | move *n* columns to the right |
| `ESC Qn SP W` | *n* columns of dots follow (`SP` is a space) |
| line feed | next band |
| form feed | end of the page |

A column has 3 bytes from top to bottom. The highest bit of each byte is the top dot. The resolution is 180 dpi in both directions. An empty band is only a line feed, and empty columns at the left are skipped with `ESC [n a`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [gdevfmpr.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevfmpr.c)
- [Fujitsu catalogue of printers](https://archive.org/details/manualzilla-id-6550886)
