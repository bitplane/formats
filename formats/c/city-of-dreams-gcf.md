---
id: city-of-dreams-gcf
name: "City of Dreams model (GCF)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["gcf"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software", "date"]
---

# City of Dreams model (GCF)

Models of an online game that the plug-in calls City of Dreams. The file is a list of triangles and a list of points, without a mark.

## How to recognise it

No mark. The file begins with the number of triangles.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_CityOfDreams_gcf.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_CityOfDreams_gcf.py)

## Samples

None recorded yet.

## Original software

No copy of the game was found. The items of the Internet Archive and the web were searched by its title.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes.

1. Number of triangles. Each has 60 bytes: three indices of points, 36 unknown bytes (their size would fit three normals), 12 bytes that are perhaps three indices of texture coordinates.
2. Number of points, 3 floating-point numbers each.
3. Number of texture coordinates, 2 floating-point numbers each.

Indices start at 1. The plug-in mirrors the first axis. It takes the texture from a DDS file with the same name.

## Open questions and notes

- The plug-in doesn't use the texture coordinates.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [`fmt_CityOfDreams_gcf.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_CityOfDreams_gcf.py)
