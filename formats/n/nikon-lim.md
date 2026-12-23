---
id: nikon-lim
name: "Nikon LIM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["lim"]
mime_types: []
platforms: []
developers: ["Laboratory Imaging"]
first_released: "~2004"
date_basis: "estimate, with a sourced limit of <=2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# Nikon LIM

Microscope pictures from software by Laboratory Imaging, the company that also works on Nikon's ND2 files.

## How to recognise it

No signature is known. Bio-Formats goes by the extension `.lim`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads files that are not packed. It refuses packed ones |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [Bio-Formats' page](https://bio-formats.readthedocs.io/en/stable/formats/lim.html) and source are the only descriptions.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nikon ND2](../n/nikon-nd2.md): the later format from the same makers

## Technical specification

From Bio-Formats' source. The header gives the width and height, the bits per pixel, and whether the file is packed, as 2-byte numbers. If the bits can be divided by three, the picture is in colour. The pixels begin at byte 2,379 (hexadecimal 94B).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [Bio-Formats: LIM](https://bio-formats.readthedocs.io/en/stable/formats/lim.html)
- [Bio-Formats: `LIMReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/LIMReader.java)
