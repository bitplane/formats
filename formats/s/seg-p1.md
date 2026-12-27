---
id: seg-p1
name: "SEG P1"
also_known_as: ["SEG-P1", "SEG P1 (1983)"]
kinds: ["vector", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Society of Exploration Geophysicists"]
first_released: "1983"
date_basis: "sourced: [the paper that defines it](https://gdr.openei.org/files/1386/seg_p1_p2_p3%20(1).pdf)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "software that opens it"]
---

# SEG P1

A format for the places where seismic measurements were made, used to draw maps of survey lines. It was made for magnetic tape. Each record of 80 characters is one shot with its line, number, place and time.

## How to recognise it

- The first character of the file is `H`
- Records have 80 characters, normally in EBCDIC and without line ends

## Versions and variants

SEG P2 and SEG P3 come from the same paper. They hold the field data of the positioning systems, at sea and on land, and aren't described here.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/seg-p1/seg-p1.htm) | commercial converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SEG standard exchange formats for positional data](https://gdr.openei.org/files/1386/seg_p1_p2_p3%20(1).pdf), J. G. Morgan, L. H. Spradley, G. A. Worthington and I. J. McClelland, Geophysics 48, 1983, pages 488–503. Appendix A is SEG P1

## Samples

The paper prints a head and 20 records.

## Original software

There is no single program. The format is a standard for the exchange of positions between the firms that take part in a survey.

## Related formats

- [SEG-Y](../s/seg-y.md), the society's format for the measurements themselves

## Technical specification

On tape: 9 tracks, blocks of 1600 bytes, which are 20 records of 80 characters. EBCDIC is the rule, ASCII is allowed. One file mark ends a file, two end the tape.

The first block is the head. It can have more than one block. The first character of a block is `H`; the rest is free text with the survey, the firms, the ellipsoid, the map projection and the units.

Data record, columns counted from 1:

| Columns | |
|---|---|
| 1 | blank |
| 2–17 | name of the line, set to the left |
| 18–25 | number of the shot, set to the right |
| 26 | `A` for the first repeated shot with this number, `B` for the second and so on |
| 27–35 | latitude: degrees 2, minutes 2, seconds 4 with two implied decimals, `N` or `S` |
| 36–45 | longitude: degrees 3, minutes 2, seconds 4 with two implied decimals, `E` or `W` |
| 46–53 | easting on the map |
| 54–61 | northing on the map |
| 62–66 | depth of the water or height above the sea |
| 67–68 | year |
| 69–71 | day of the year |
| 72–77 | hours, minutes, seconds, Greenwich time |
| 78–80 | free |

Latitude and longitude can also be grads with five decimals, 8 and 9 digits. The head must say how many decimals the map coordinates have.

All map coordinates in a file are in one projection and zone. A survey across two zones needs two files.

## Open questions and notes

None.

## Sources

- [SEG standard exchange formats for positional data](https://gdr.openei.org/files/1386/seg_p1_p2_p3%20(1).pdf)
