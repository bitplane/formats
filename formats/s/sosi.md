---
id: sosi
name: "SOSI (Norwegian map data)"
also_known_as: ["Samordnet opplegg for stedfestet informasjon"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["sos"]
mime_types: []
platforms: []
developers: ["Statens kartverk (Norwegian mapping authority)"]
first_released: "<=2006"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# SOSI (Norwegian map data)

The text format for map data in Norway. Dots at the start of each name show how deep it lies in the structure. A file can hold points, lines, arcs, texts and areas, with the Norwegian names of the things they stand for.

## How to recognise it

The first element is `.HODE`, and the last is `.SLUTT`. Near the start there are `..TRANSPAR`, `...KOORDSYS` and `..SOSI-VERSJON`. In a UTF-8 file a byte order mark may come first.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 4.0 | notation described in a document of November 2006 | SOSI notation 4.0 |
| 4.5 | June 2012; UTF-8 is allowed; the older arc and circle `BUE` and `SIRKEL` are replaced by `BUEP` and `SIRKELP` | SOSI realisation 4.5 |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads points, lines, arcs and areas through the library FYBA of the Norwegian mapping authority |
| FYBA | open library for reading and writing the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SOSI notation 4.0](https://standarder.geonorge.no/sosi/del-1-generell-del/sosi-format-notasjon/4.0/sosi-format-notasjon-40-sosi-generell-del.pdf): how names, values and references are written (Norwegian, PDF)
- [Realisation in SOSI format and GML 4.5](https://standarder.geonorge.no/sosi/del-1-generell-del/sosi-realisering-sosi-gml/4.5/realisering-i-sosi-format-og-gml-45-sosi-generell-del.pdf): header, kinds of shapes and an example file (Norwegian, PDF)
- [FYBA](https://github.com/kartverket/fyba): source of the mapping authority's library
- [GDAL SOSI page](https://gdal.org/en/stable/drivers/vector/sosi.html): what the driver reads

## Samples

- Test files of GDAL: [test_duplicate_fields.sos](https://github.com/OSGeo/gdal/blob/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/sosi/test_duplicate_fields.sos) (7,839 bytes)

## Original software

There is no original program: SOSI is the Norwegian standard for exchange between many programs.

## Related formats

None known.

## Technical specification

**Notation.** An element is a name and its values. The number of dots before the name is its level: `.` for an object, `..` for its properties, `...` for parts of a property. Names have letters, digits, `-` and `_`; only the first 16 characters count, and capital and small letters are the same. Fields are split by spaces, tabs or line ends.

| Sign | Meaning |
|---|---|
| `!` | comment up to the end of the line |
| `*` | value missing |
| `@` | take the value of the level above |
| `&` | joins two pieces of a text |
| `123:` | number of this object |
| `:123` | refers to object 123 |
| `:-123` | the same, in the opposite direction |
| `(:67)` | the part is cut out, as an island |

**Header.** `.HODE` holds the character set `..TEGNSETT` (such as `UTF-8`, `ISO8859-1`, `ISO8859-10`, `DOSN8`, `ND7`, `DECN7`), the limits `..OMRÅDE`, the version `..SOSI-VERSJON`, and `..TRANSPAR` with the number of the coordinate system (`...KOORDSYS`), the zero point (`...ORIGO-NØ`) and the unit (`...ENHET`).

**Coordinates.** They follow `..NØ` (north, east) or `..NØH` (north, east, height) and are whole numbers. The real value is number × `ENHET` + `ORIGO`. Height and depth can have units of their own (`...ENHET-H`, `...ENHET-D`). `...KP 1` after a point marks a node where lines meet.

**Objects.** Each starts with its kind of shape and a number, then `..OBJTYPE` with the kind of thing, its properties, and last its coordinates.

| Shape | Contents |
|---|---|
| `PUNKT` | a point |
| `SVERM` | a group of points |
| `KURVE` | straight lines from point to point |
| `BUEP` | an arc through three points: start, a point on the way, end |
| `SIRKELP` | a circle through three points |
| `KLOTOIDE` | the curve between a straight road and an arc: start and end, with the radius at both in `..KLOTRAD1` and `..KLOTRAD2` (plus bends to the right, minus to the left) and `..KLOTPAR` |
| `BEZIER` | Bezier curves joined end to end: a first point, then three points for each curve |
| `TEKST` | text at a place |
| `FLATE` | an area. `..REF` lists the lines around it, and one point lies inside |
| `TRASE` | a route made of other lines |
| `OBJEKT` | something without a shape |

    .KURVE 250:
    ..OBJTYPE EiendomsGrense
    ..NØ
    23456 2345
    23460 2345

## Open questions and notes

- The names of things and their properties are fixed in object lists for each subject, which are separate documents.
- A document for version 5.0 exists on a site that didn't answer. It was not read.

## Sources

- [SOSI notation 4.0](https://standarder.geonorge.no/sosi/del-1-generell-del/sosi-format-notasjon/4.0/sosi-format-notasjon-40-sosi-generell-del.pdf)
- [Realisation in SOSI format and GML 4.5](https://standarder.geonorge.no/sosi/del-1-generell-del/sosi-realisering-sosi-gml/4.5/realisering-i-sosi-format-og-gml-45-sosi-generell-del.pdf)
- [FYBA](https://github.com/kartverket/fyba)
- [GDAL SOSI page](https://gdal.org/en/stable/drivers/vector/sosi.html)
