---
id: gipd
name: "GIPD (Granite Image Printer Driver)"
also_known_as: ["Granite Image Printer Driver", "GDIJ"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Granite Systems"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright line of the free decoder"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "second reader"]
---

# GIPD (Granite Image Printer Driver)

Print data of the Dell 1125 and Lexmark X500 multi-function printers, made by a driver of Granite Systems. The order of the records is known, but not how the dots inside them are packed.

## How to recognise it

Blocks of 128 bytes that end with the letters `OFST`, and after them records that begin with `GDIJ`, `GDIP` and `GDIB`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/gipddecode.c) | the program `gipddecode` lists the records; it cannot show the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gipddecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/gipddecode.c): the program that lists the records

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Dell 1125" and "Lexmark X500".

## Related formats

- [SLX (Lexmark C500)](../s/slx-lexmark.md): the language of another Lexmark printer

## Technical specification

From foo2zjs's source. No second reader was found. Numbers have the high byte first.

The file starts with a long row of 128-byte blocks: 124 bytes of unknown meaning, then `OFST`. On the Dell the records follow directly. On the Lexmark there are `@PJL` lines first.

A record has a 12-byte header: four letters, a length (4) and a second length (4).

| Letters | Record |
|---|---|
| `GDIJ` | start of the job, with settings such as the paper |
| `GDIP` | start of a page. The first two numbers seem to give the width and height divided by 254; the byte at offset 20 is the number of planes |
| `GDIB` | a band of dots. Three more lengths follow the header, so that there are four parts, one for each ink |
| `PIDG` | end of the page, without a length |
| `JIDG` | end of the job |

**Not known:** the packing of the bands, the meaning of the `OFST` blocks and of most settings.

## Open questions and notes

None recorded yet.

## Sources

- [gipddecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/gipddecode.c)
