---
id: varian-fdf
name: "Varian FDF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["fdf"]
mime_types: []
platforms: []
developers: ["Varian"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "samples"]
---

# Varian FDF

Scientific scans, made of slices and echoes, from instruments by Varian. The format now belongs to Agilent Technologies.

## How to recognise it

The file starts with lines of text that look like C code, such as `int bits = 32;`. A form feed (`0C`) ends the text.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads 8-, 16- and 32-bit whole numbers and 32-bit floating-point; puts files of one series together; does not write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Varian FDF](https://bio-formats.readthedocs.io/en/stable/formats/varian-fdf.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the source of Bio-Formats.

- Each line of the text part gives a type, a name and a value. Lines that start with `#` are comments.
- `matrix[]` gives width, height and sometimes depth. `bits` gives the bits per value, and `*storage` says whether they are floating-point.
- `span[]` and `origin[]` give the real size and place of the scan.
- `slices` and `echoes` say that the series is spread over several files.
- The pixels follow the text without packing. `bigendian` is 0 if their low byte comes first.

## Open questions and notes

- Bio-Formats has read the format since version 4.2.1 (November 2010). No date for the format itself was found.

## Sources

- Date: no source
- [Bio-Formats: `VarianFDFReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/VarianFDFReader.java)
- [Bio-Formats: version history](https://bio-formats.readthedocs.io/en/stable/about/whats-new.html)
