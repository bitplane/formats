---
id: olympus-oir
name: "Olympus OIR"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["oir", "poir", "mpoir"]
mime_types: []
platforms: []
developers: ["Olympus (now Evident)"]
first_released: "~2014"
date_basis: "estimate, with a sourced limit of <=2017"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Olympus OIR

Pictures from newer Olympus FluoView microscopes. `.poir` is a ZIP file with several `.oir` files, and `.mpoir` a ZIP file with several `.poir` files.

## How to recognise it

Begins with the text `OLYMPUSRAWFORMAT`. The extension is `.oir`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [oirfile](https://github.com/cgohlke/oirfile) (Python) | reads `.oir`, `.poir` and `.mpoir` |
| Bio-Formats (Java) | reads `.oir`; made together with Olympus |
| Olympus Viewer plugin for ImageJ | reads; named by Bio-Formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Olympus OIR](https://bio-formats.readthedocs.io/en/stable/formats/olympus-oir.html)
- [oirfile documentation](https://www.cgohlke.com/docs/oirfile/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Olympus FluoView image](../o/olympus-fluoview-image.md): the older format

## Technical specification

From Bio-Formats' source. After the signature the file has blocks of XML with the settings, and blocks of pixels. The name of a block of pixels says which depth, time and colour it belongs to.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://bio-formats.readthedocs.io/en/stable/formats/olympus-oir.html>
- [Bio-Formats: `OIRReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/OIRReader.java)
- [oirfile: README](https://github.com/cgohlke/oirfile)
