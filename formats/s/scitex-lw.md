---
id: scitex-lw
name: "Scitex LW (Linework)"
also_known_as: ["Scitex HandShake LW"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Scitex workstations", "Classic Mac OS"]
developers: ["Scitex"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "original software"]
---

# Scitex LW (Linework)

Pictures with up to 255 colours from Scitex systems for preparing pages for print. LW means linework: flat areas of colour, such as text and logos. It is one of the five Scitex HandShake formats.

## How to recognise it

The letters `LW` at offset 80.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| Handshake/LW (closed, old) | a plug-in for Photoshop by Total Integration; reads and writes, also only a part of a file |
| LineWorker (closed, old) | a plug-in for Photoshop 2.0.1 or later by IN Software; reads and writes |
| Colorize (closed, old) | a picture editor for the Macintosh by DS Design; reads and writes |
| IMPosing Color System (closed, old) | puts pages together on the Macintosh; reads |

No open reader was found.

## Documentation

- [Graphics File Formats: Scitex HandShake](https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/) (archived copy)

## Samples

None found yet.

## Original software

The Scitex systems themselves. No copy of the programs for the Macintosh in the table above was found:

- Handshake/LW was on sale by September 1992 for $895, says [MacUser, September 1992](https://archive.org/details/MacUser9209September1992). It needed a key plugged into the computer, say the maker's [questions and answers](https://web.archive.org/web/20060328200418/http://www.totalint.com/support/handshakefaq.asp)
- Combine/CTLW, also by Total Integration, put a Scitex CT file and a linework file together into one CMYK picture ([MacUser, September 1992](https://archive.org/details/MacUser9209September1992))
- LineWorker and IMPosing Color System are in a list of programs of 1994
- Colorize is in the same list. Version 2.0 came out in 1995, says [Editor & Publisher, 30 September 1995](https://archive.org/details/sim_editor-publisher_1995-09-30_128_39)

## Related formats

- [Scitex CT](../s/scitex-ct.md): full-colour pictures
- [Scitex BM](../s/scitex-bm.md): two colours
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
| 56 | 1 | number of colours, 1 to 255 |
| 57 | 1 | direction of scanning, as in Scitex CT |

Then comes a table with 18 bytes for each colour: its number, a zero, and the amounts of up to 16 inks.

The pixels are always packed as pairs of bytes: a colour number, and how many pixels have it (1 to 255). Every row begins and ends with a pair of zeros.

## Open questions and notes

None recorded yet.

## Sources

- Date, the year HandShake came into use: <https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/>
- <https://web.archive.org/web/20140711150035/http://oreilly.com/www/centers/gff/formats/scitex/>
- The programs for the Macintosh: [Macintosh Product Registry](https://archive.org/details/macintosh-product-registry-v-7-n-4), volume 7, number 4, 1994
- Total Integration: [MacUser, September 1992](https://archive.org/details/MacUser9209September1992) and the maker's [questions and answers](https://web.archive.org/web/20060328200418/http://www.totalint.com/support/handshakefaq.asp), archived in 2006
- Colorize 2.0: [Editor & Publisher, 30 September 1995](https://archive.org/details/sim_editor-publisher_1995-09-30_128_39)
