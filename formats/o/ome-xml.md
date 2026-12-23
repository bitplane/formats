---
id: ome-xml
name: "OME-XML"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ome"]
mime_types: []
platforms: []
developers: ["Open Microscopy Environment"]
first_released: "<=2005"
date_basis: "sourced; the year of the article that describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# OME-XML

A text format for microscope pictures and everything known about how they were taken. It comes from the Open Microscopy Environment (OME). Its owners now advise [OME-TIFF](../o/ome-tiff.md) for storing pictures.

## How to recognise it

An XML file whose first element is `OME`, with an address such as `http://www.openmicroscopy.org/Schemas/OME/2016-06`. The extension is `.ome`.

## Versions and variants

Versions are named after the month. Since 2007 the month is part of the address in the file.

| Version | Date | What changed | Source |
|---|---|---|---|
| June 2007 | 2007 | First with the present kind of address | [OME](https://ome-model.readthedocs.io/en/stable/schemas/index.html) |
| February and September 2008, September 2009 | 2008–2009 | See the list of changes | [OME](https://ome-model.readthedocs.io/en/stable/schemas/index.html) |
| April and June 2010, June 2011, June 2012, June 2013 | 2010–2013 | See the list of changes | [OME](https://ome-model.readthedocs.io/en/stable/schemas/index.html) |
| January 2015 | 2015 | See the list of changes | [OME](https://ome-model.readthedocs.io/en/stable/schemas/index.html) |
| June 2016 | 2016 | The newest in the list | [OME](https://ome-model.readthedocs.io/en/stable/schemas/index.html) |

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | the owner's own library; reads the pixels held in the XML |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OME-XML](https://ome-model.readthedocs.io/en/stable/ome-xml/index.html), OME
- [List of versions](https://ome-model.readthedocs.io/en/stable/schemas/index.html), OME
- [The Open Microscopy Environment (OME) Data Model and XML file](https://doi.org/10.1186/gb-2005-6-5-r47), Genome Biology, 2005

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OME-TIFF](../o/ome-tiff.md): the same description in a TIFF file
- [OME-Zarr](../o/ome-zarr-ngff.md): a newer format from the same group

## Technical specification

The pixels are written as text (base64) in elements called `BinData`. Other elements hold the size, the colours, the microscope and its settings, and the experiment.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://doi.org/10.1186/gb-2005-6-5-r47> (the record at Crossref)
- <https://ome-model.readthedocs.io/en/stable/ome-xml/index.html>
- <https://ome-model.readthedocs.io/en/stable/schemas/index.html>
- [Bio-Formats: `OMEXMLReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-bsd/src/loci/formats/in/OMEXMLReader.java)
