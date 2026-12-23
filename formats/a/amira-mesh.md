---
id: amira-mesh
name: "Amira Mesh"
also_known_as: ["AmiraMesh", "Avizo"]
kinds: ["scientific or geospatial"]
extensions: ["am", "amiramesh", "grey", "hx", "labels"]
mime_types: []
platforms: []
developers: ["Zuse Institute Berlin", "Visage Imaging"]
first_released: "~1999"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Amira Mesh

The data format of Amira, a program for looking at 3D scans, and of its sister program Avizo. A file holds one or more tables of numbers, such as the voxels of a scan, after a text header that describes them.

## How to recognise it

The file begins with the text `# AmiraMesh` or `# Avizo`, followed by `ASCII` or `BINARY`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java, GPL) | reads scans stored as whole or decimal numbers, plain or packed; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Amira Mesh](https://bio-formats.readthedocs.io/en/stable/formats/amira-mesh.html)
- [Bio-Formats: `AmiraReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/AmiraReader.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats' source. The first line gives the kind of data: text, or binary, with `BINARY-LITTLE-ENDIAN` for the other byte order. The text header then lists sizes, settings such as `Materials` with their colours, and one line per table with its number type and a mark such as `@1`. The table itself follows later in the file after the same mark.

Tables can be packed: `HxZip` is zlib and `HxByteRLE` is run-length coding.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Amira_(software)>
- [Bio-Formats: Amira Mesh](https://bio-formats.readthedocs.io/en/stable/formats/amira-mesh.html)
- [Bio-Formats: `AmiraReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/AmiraReader.java)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AmiraMesh`, text and binary
