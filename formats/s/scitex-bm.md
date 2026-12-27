---
id: scitex-bm
name: "Scitex BM (Bitmap)"
also_known_as: ["Scitex HandShake BM"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Scitex workstations"]
developers: ["Scitex"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software"]
---

# Scitex BM (Bitmap)

Pictures with two colours from Scitex systems for preparing pages for print. It is one of the five Scitex HandShake formats.

## How to recognise it

The letters `BM` at offset 80.

## Versions and variants

No versions were found.

## What opens it

No open reader was found.

## Documentation

- [Graphics File Formats: Scitex HandShake](https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/) (archived copy)

## Samples

None found yet.

## Original software

The Scitex systems themselves: computers sold together with their programs. No copy of the programs was found.

## Related formats

- [Scitex CT](../s/scitex-ct.md): full-colour pictures
- [Scitex LW](../s/scitex-lw.md): up to 255 colours
- [Scitex PG](../s/scitex-pg.md): pages

## Technical specification

From "Graphics File Formats", in an archived copy on O'Reilly's site. Numbers are written as text: a sign and digits.

Two headers, each filling 1024 bytes, come first. The first has the file name (80 bytes) and the two-letter kind at offset 80. The second has:

| Offset | Size | What it is |
|---|---|---|
| 0 | 1 | 0 = millimetres, 1 = inches |
| 1 | 1 | number of inks |
| 2 | 2 | which inks: bit 0 cyan, 1 magenta, 2 yellow, 3 black |
| 4 | 14 | height in those units |
| 18 | 14 | width |
| 32 | 12 | height in pixels |
| 44 | 12 | width in pixels |
| 56 | 1 | 0 = the source was screened, 1 = it was linework |

Then comes a table with 18 bytes for each of the two colours: its number (0 or 1), a zero, and the amounts of up to 16 inks.

The pixels have one bit each and are not packed. The highest bit is the first pixel. Each row is filled up to an even number of bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date, the year HandShake came into use: <https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/>
- <https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/>
