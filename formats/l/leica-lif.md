---
id: leica-lif
name: "Leica LIF"
also_known_as: ["Leica Image File Format"]
kinds: ["scientific or geospatial"]
extensions: ["lif", "lifext"]
mime_types: []
platforms: []
developers: ["Leica Microsystems"]
first_released: "<=2006"
date_basis: "sourced; Bio-Formats lists a specification from 3 April 2006 or earlier"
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

# Leica LIF

A microscope file by Leica, from its Leica Application Suite software. One file can hold many pictures, with depth, time and several colours.

## How to recognise it

Begins with `70 00 00 00`, has `2A` at offset 8, and then XML text in 16-bit characters.

Names other tools give it: `Leica Image File Format`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | 2006 or earlier | First known document | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/leica-lif.html) |
| 2 | 2007 or earlier | Not found | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/leica-lif.html) |
| 3.2 | 2016 or earlier | The document also covers [LOF and XLEF](../l/leica-lof-xlef.md) | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/leica-lif.html) |

These are versions of Leica's document.

A `.lifext` file (Leica Image File Extension) can stand beside a `.lif` file and holds optional extra image data for it. It is built in the same way, but its XML text begins with `<LMSDataContainerEnhancedHeader`.

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/leica-lif.html) | reads versions 1.0 and 2.0 |
| [liffile](https://github.com/cgohlke/liffile), a Python library | reads `.lif` and `.lifext`, but not every feature |
| Leica Application Suite X | the maker's own; Bio-Formats lists it as freely available |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats page](https://bio-formats.readthedocs.io/en/stable/formats/leica-lif.html). It says the Bio-Formats team has specifications but may not share them.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Leica LOF / XLEF](../l/leica-lof-xlef.md): from the same maker, with each picture in its own file
- [Leica LEI](../l/leica-lei.md): another microscope format from the same maker

## Technical specification

From Bio-Formats' source. The file is a row of blocks, little-endian:

- First block: `70 00 00 00`, a length, `2A`, the number of characters, then XML text in 16-bit characters that describes every picture.
- Every other block: `70 00 00 00`, a length, `2A`, the size of the pixels (4 or 8 bytes), `2A`, a name, then the pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [Bio-Formats: `LIFReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/LIFReader.java)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
- [liffile: `liffile.py`](https://github.com/cgohlke/liffile/blob/a93a4b394035a63857c6da406efdff48ae0aab72/liffile/liffile.py): the ending `.lifext`
