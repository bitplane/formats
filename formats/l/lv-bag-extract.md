---
id: lv-bag-extract
name: "BAG 2.0 extract (Dutch addresses and buildings)"
also_known_as: ["LV BAG 2.0 Extract", "BAG 2.0 Extract", "Basisregistratie Adressen en Gebouwen"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xml", "zip"]
mime_types: []
platforms: []
developers: ["Kadaster (Netherlands)"]
first_released: ""
date_basis: "no source"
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

# BAG 2.0 extract (Dutch addresses and buildings)

The files in which the Dutch land registry gives out all addresses and buildings of the Netherlands. They are XML, with outlines and points written in GML. A new full set comes out each month.

## How to recognise it

XML text with the namespaces `http://www.kadaster.nl/schemas/standlevering-generiek/1.0` and `http://www.kadaster.nl/schemas/lvbag/extract-deelbestand-lvc/v20200601`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 2.0, full set | this page | GDAL page and source |
| 2.0, changes only | uses `mutatielevering-generiek/1.0`; GDAL refuses it | GDAL source |
| 1.0 | an older layout that GDAL doesn't read | GDAL page |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the full set, one kind of object from each file, since version 3.2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDAL LVBAG page](https://gdal.org/en/stable/drivers/vector/lvbag.html): what the driver reads, with links to the schemas
- [GDAL ogrlvbaglayer.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/lvbag/ogrlvbaglayer.cpp): the elements and fields, as code
- [Kadaster, BAG 2.0 Extract](https://www.kadaster.nl/zakelijk/producten/adressen-en-gebouwen/bag-2.0-extract): what is in the set and how often it is made (Dutch)

## Samples

- The full set is free from the [Kadaster](https://www.kadaster.nl/zakelijk/producten/adressen-en-gebouwen/bag-2.0-extract). It is large.
- [Test files of GDAL](https://github.com/OSGeo/gdal/tree/c9aa849e9a51941f02093f081deac54259fa4a31/autotest/ogr/data/lvbag), for example `pnd.xml` (24,348 bytes) and `archive_single.zip` (29,323 bytes)

## Original software

There is no original program: the files are how the land registry gives out its data.

## Related formats

None known.

## Technical specification

The set is packed as zip. Each XML file in it holds one kind of object:

| Code | Object | Shape and main fields |
|---|---|---|
| `pnd` | Pand: building | outline; year it was built |
| `vbo` | Verblijfsobject: unit such as a flat or a shop | place; use; floor area; the building it is in |
| `num` | Nummeraanduiding: address | no shape; house number, letter, addition, postcode |
| `opr` | Openbare ruimte: street or square | no shape; name and kind |
| `lig` | Ligplaats: place for a houseboat | outline |
| `sta` | Standplaats: place for a caravan | outline |
| `wpl` | Woonplaats: town | outline; name |

In the file, `sl:standBestand` is around all objects, and each object stands in its own `sl-bag-extract:bagObject`. `objecten:identificatie` is its number and `objecten:geometrie` holds the shape in GML. References to other objects have the prefix `objecten-ref`. For units and places the main address is `heeftAlsHoofdadres` and further ones are `heeftAlsNevenadres`.

All objects also have a status, the date and number of the document behind the entry, the days between which this state was valid (`beginGeldigheid`, `eindGeldigheid`) and the times of registration. One object can be there several times with different days.

Coordinates are metres in the Dutch national system, EPSG:28992.

## Open questions and notes

- The makers' schemas are on a site that refuses automated readers, so the elements were read from GDAL's source.

## Sources

- Date: no source
- [GDAL LVBAG page](https://gdal.org/en/stable/drivers/vector/lvbag.html)
- [GDAL ogrlvbaglayer.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/lvbag/ogrlvbaglayer.cpp)
- [Kadaster, BAG 2.0 Extract](https://www.kadaster.nl/zakelijk/producten/adressen-en-gebouwen/bag-2.0-extract)
