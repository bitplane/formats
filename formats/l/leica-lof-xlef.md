---
id: leica-lof-xlef
name: "Leica LOF / XLEF"
also_known_as: ["Leica Object Format"]
kinds: ["scientific or geospatial"]
extensions: ["lof", "xlef"]
mime_types: []
platforms: []
developers: ["Leica Microsystems"]
first_released: "<=2016"
date_basis: "sourced; Bio-Formats lists a specification from 15 December 2016 or earlier"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Leica LOF / XLEF

Leica's microscope files with each picture in a file of its own. A `.lof` file holds the pixels. An `.xlef` file is a list that points at `.lof` and other files.

## How to recognise it

- `.lof` begins with `70 00 00 00`, has `2A` at offset 8, and then a name starting `LMS_Ob` in 16-bit characters.
- `.xlef` is XML text.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/leica-lof.html) | reads both since version 6.9.0 (February 2022); the code came from Leica |
| Leica Application Suite X | the maker's own |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: LOF](https://bio-formats.readthedocs.io/en/stable/formats/leica-lof.html)

## Samples

- [Leica XLEF samples](https://downloads.openmicroscopy.org/images/Leica-XLEF/) at the Open Microscopy Environment, given by Leica

## Original software

None recorded yet.

## Related formats

- [Leica LIF](../l/leica-lif.md): from the same maker, with everything in one file

## Technical specification

A `.lof` file has three parts: a header, the pixels, and XML text that describes them. The parts are marked with `70 00 00 00` and `2A`, as in [LIF](../l/leica-lif.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://bio-formats.readthedocs.io/en/stable/formats/leica-lif.html>, which lists the specification that also covers LOF and XLEF
- [Bio-Formats: `LOFReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/LOFReader.java)
- [Bio-Formats release notes](https://github.com/ome/bio-formats-documentation/blob/master/sphinx/about/whats-new.rst)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
