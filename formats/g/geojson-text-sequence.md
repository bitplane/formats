---
id: geojson-text-sequence
name: "GeoJSON text sequence"
also_known_as: ["GeoJSONSeq", "GeoJSONL", "newline-delimited GeoJSON"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["geojsons", "geojsonl"]
mime_types: ["application/geo+json-seq"]
platforms: []
developers: ["Internet Engineering Task Force"]
first_released: "2017"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# GeoJSON text sequence

[GeoJSON](../g/geojson.md) objects one after the other in one file, without a list around them. A program can read a very large file object by object and can add new ones at the end.

## How to recognise it

In the standard form each object starts with the byte `1E` and ends with `0A`. In the other form each line of the file is a full GeoJSON object.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| RFC 8142 | a record separator (`1E`) before each object | RFC 8142 |
| newline-delimited | one object on each line, no separator byte | GDAL |

## What opens it

| Program | What it does |
|---|---|
| GDAL | reads and writes both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFC 8142](https://www.rfc-editor.org/rfc/rfc8142.txt): the form with the separator byte
- [GDAL GeoJSONSeq page](https://gdal.org/en/stable/drivers/vector/geojsonseq.html): both forms and their file endings

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Each record is the byte `1E` (RS), one GeoJSON object in UTF-8 and the byte `0A` (LF). Any GeoJSON object is allowed, and a file may mix kinds.

In the form without `1E` an object can't have line breaks inside, because the line break ends it.

GDAL uses the ending `.geojsons` for the form with `1E` and `.geojsonl` for the form with lines. The RFC names no ending.

## Open questions and notes

None recorded yet.

## Sources

- [RFC 8142](https://www.rfc-editor.org/rfc/rfc8142.txt)
- [GDAL GeoJSONSeq page](https://gdal.org/en/stable/drivers/vector/geojsonseq.html)
