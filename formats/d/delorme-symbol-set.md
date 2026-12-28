---
id: delorme-symbol-set
name: "DeLorme symbol set"
also_known_as: ["DeLorme vector symbol data", "XSym symbol set"]
kinds: ["icon or cursor", "raster", "vector"]
extensions: ["dim", "sym"]
mime_types: []
platforms: ["Windows"]
developers: ["DeLorme"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# DeLorme symbol set

Small symbols that DeLorme's map programs place on a map. A symbol set, `.dim`, holds up to 250 symbols of 24 x 24 pixels. The user makes it with XSym, the symbol editor that comes with Street Atlas USA, Topo North America and XMap. A second kind of file, `.sym`, holds symbols made of lines.

## How to recognise it

A `.sym` file starts with the text `DeLorme Vector Symbol Data Version `, by TrID's list, from 2 files. No first bytes are known for `.dim`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XSym (Windows, closed) | makes and changes `.dim` files, and takes in bitmaps |
| Street Atlas USA, Topo North America, XMap (Windows, closed) | show the symbols on maps |

## Documentation

No description of the layout was found.

- [Street Atlas USA 2015 user guide](https://static.garmin.com/pumac/Street_Atlas2015.pdf) (PDF), "Symbol Sets"
- [Topo North America 9.0 user guide](https://static.garmin.com/pumac/TopoNA9Manual.pdf) (PDF), the same chapter
- [XMap 6 manual](https://www.manualsdir.com/manuals/77162/delorme-6.html?page=280), the pages on XSym
- [TrID's definition of the vector symbols](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sym-delorme.trid.xml), from 2 files

## Samples

None recorded yet.

## Original software

- [Street Atlas USA 2005](https://archive.org/details/delorme-street-atlas-usa-2005-program-data-disc-earthmate-gps) at archive.org

It wasn't opened for this page.

## Related formats

- [DeLorme drawing layer](../d/delorme-draw-an1.md): drawings on the map, which use the symbols by number
- [DeLorme map file](../d/delorme-map-file.md): the workspace of the same programs

## Technical specification

The layouts aren't known.

## Open questions and notes

- The guides give the folder `C:\DeLorme Docs\Symbols` for the symbol sets.
- No document that was found speaks of the `.sym` files, so their place in the programs isn't known.

## Sources

- Date: no source
- [Street Atlas USA 2015 user guide](https://static.garmin.com/pumac/Street_Atlas2015.pdf)
- [Topo North America 9.0 user guide](https://static.garmin.com/pumac/TopoNA9Manual.pdf)
- [XMap 6 manual](https://www.manualsdir.com/manuals/77162/delorme-6.html?page=280)
- [TrID's definition of the vector symbols](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sym-delorme.trid.xml)
