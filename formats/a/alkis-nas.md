---
id: alkis-nas
name: "ALKIS NAS (German cadastral exchange)"
also_known_as: ["NAS", "Normbasierte Austauschschnittstelle", "ALKIS", "AAA"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xml", "gzip", "zip"]
mime_types: []
platforms: []
developers: ["Arbeitsgemeinschaft der Vermessungsverwaltungen der Länder (AdV)"]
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
needs: ["date", "samples", "original software"]
---

# ALKIS NAS (German cadastral exchange)

The format in which German land survey offices give out the cadastral map: parcels, buildings, borders and owners. It is XML, and the shapes in it are written in GML.

## How to recognise it

XML text that names the GML namespace (`opengis.net/gml`) and also one of the words `NAS-Operationen`, `AAA-Fachschema`, `aaa.xsd` or `aaa-suite` near the start. The first element is often `AX_Bestandsdatenauszug`. The file may be packed with gzip or zip.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| GeoInfoDok 6 and 7.1.2 | element names and namespaces differ between them | norBIT/alkisimport |
| `AX_Bestandsdatenauszug` | an extract of the data as it is | offices of Lower Saxony and Brandenburg |
| `AX_Fortfuehrungsauftrag` | changes to be made | office of Brandenburg |
| NBA | repeated delivery of changes to a user who already has the data | office of Lower Saxony |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads the objects; since version 3.7 it needs a template that says which objects and fields there are |
| alkisimport | open tool that loads the files into a database with the help of GDAL |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lower Saxony, "AAA-Datenübermittlung", part II](https://lgln.niedersachsen.de/download/161485): structure of the files, coordinates and packing (German, PDF)
- [Brandenburg, description of NAS survey data](https://geobasis-bb.de/sixcms/media.php/9/240321_Beschreibung_der_NAS-Erhebungsdaten_ALKIS-Brandenburg_GID-7.pdf): kinds of files and the objects in them (German, PDF)
- [GDAL NAS page](https://gdal.org/en/stable/drivers/vector/nas.html): options and templates
- [GDAL ogrnasdriver.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/nas/ogrnasdriver.cpp): how the reader knows the file
- [alkisimport](https://github.com/norBIT/alkisimport): templates for both versions of the data model

## Samples

None recorded yet.

## Original software

Not found. ALKIS is an exchange standard of the German land offices. No single program behind it is known. The titles of archive.org were searched for "ALKIS" and "ATKIS". The web archive's index has no sample file from the offices' common site, adv-online.de.

## Related formats

None known.

## Technical specification

The text is XML 1.0 in UTF-8. An extract has this structure:

    AX_Bestandsdatenauszug
      enthaelt
        wfs:FeatureCollection
          gml:featureMember
            (one object, such as a parcel or a building)

Each object carries its own shape in full, as GML, in the property `position`. Parcels that lie side by side therefore both have the points of the shared border. Objects refer to each other with XLink, and only from one of the two sides.

Each shape names its coordinate system with a short name of the AdV, such as `urn:adv:crs:ETRS89_UTM33`. The start of the file can give a usual one, which may then be left out. Values are in metres with three decimal places. In the files of Lower Saxony the east value has no zone number in front.

A delivery of changes uses the transaction part of the Web Feature Service rules, with objects to add, replace and delete.

## Open questions and notes

- The names of the objects are in the AdV's documents "GeoInfoDok", which were not read for this page.
- The two offices describe their own deliveries. Other German states may differ in details such as file names.

## Sources

- Date: no source
- [Lower Saxony, "AAA-Datenübermittlung", part II](https://lgln.niedersachsen.de/download/161485)
- [Brandenburg, description of NAS survey data](https://geobasis-bb.de/sixcms/media.php/9/240321_Beschreibung_der_NAS-Erhebungsdaten_ALKIS-Brandenburg_GID-7.pdf)
- [GDAL NAS page](https://gdal.org/en/stable/drivers/vector/nas.html)
- [GDAL ogrnasdriver.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/nas/ogrnasdriver.cpp)
- [alkisimport](https://github.com/norBIT/alkisimport)
