---
id: aperio-afi
name: "Aperio fluorescence image list (AFI)"
also_known_as: ["AFI"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["afi"]
mime_types: []
platforms: ["Windows"]
developers: ["Aperio", "Leica Biosystems"]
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
needs: ["date", "samples", "documentation"]
---

# Aperio fluorescence image list (AFI)

A small XML file that ties together the scans of one fluorescence slide. Aperio's slide scanner photographs such a slide once per dye and writes each photograph as a slide file of its own ([Aperio SVS](../a/aperio-svs.md)); the AFI file lists them, so that a viewer can lay them over each other.

## How to recognise it

Text, in XML, with `Path` elements that name files ending in `.svs`. The ending is `.afi`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads the list and the slide files as one picture with several channels |
| Aperio ImageScope | the maker's viewer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats, `AFIReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/AFIReader.java): how the list is used and which values are taken from the slide files
- [Bio-Formats, Aperio AFI](https://bio-formats.readthedocs.io/en/latest/formats/aperio-afi.html): ending, owner and viewer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Aperio SVS](../a/aperio-svs.md): the pictures themselves

## Technical specification

Bio-Formats uses one thing from the XML: the text of every `Path` element, in order. Each is the name of an SVS file, looked for in the folder of the AFI file. One SVS file is one channel.

All files must have the same size and the same reduced copies. The last two pictures of an SVS file, which are the label and the overview of the slide, aren't channels and are taken from the first file only.

- **Name of the channel**: the name of the dye written in the description text of the SVS file or, without that, the part of the file name between the first `_` and the first `.`.
- **Wavelengths, exposure time and display colour**: from the same description text.

## Open questions and notes

- The names of the other elements aren't in the source.

## Sources

- Date: no source
- [Bio-Formats, `AFIReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/AFIReader.java)
- [Bio-Formats, Aperio AFI](https://bio-formats.readthedocs.io/en/latest/formats/aperio-afi.html)
