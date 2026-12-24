---
id: hibr-hyperspectral-vq
name: "HIBR hyperspectral image (VQ)"
also_known_as: ["VQ"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["vq"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# HIBR hyperspectral image (VQ)

A compressed picture with many narrow colour bands. A codebook holds typical spectra, and every pixel is only the number of the spectrum that fits it best. VQ stands for vector quantisation.

## How to recognise it

There is no signature. The first 16-bit number is the version, 2.

## Versions and variants

Only version 2 is described.

## What opens it

| Program | What it does |
|---|---|
| CATALYST (PCI Geomatics) | lists the format in its library for reading picture files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [HIBR Hyperspectral Image (VQ)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N216.html): the layout, from the manual of CATALYST.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The byte order of the numbers isn't stated. Whole numbers have 16 bits and no sign.

| Size | Meaning |
| --- | --- |
| 2 | Version |
| 2 | Bits per codebook number (n), 8 to 16 |
| 2 | Rows |
| 2 | Columns |
| 2 | Bands |
| 2 | Highest intensity to be plotted |
| 64 | Unit of the intensities, text |
| 4 × bands | Wavelength of each band in microns, floats |
| 2 × bands × 2<sup>n</sup> | Codebook, one band after the other |
| | Index map, rows × columns numbers of n bits |

The numbers of the index map are packed without gaps. The first number starts at the highest bit of the first byte, and high bits come before low bits.

To get a pixel, take its number from the index map and look that number up in the codebook of each band.

## Open questions and notes

- The source doesn't say what HIBR stands for or who made the format.
- One web search found no other description.

## Sources

- Date: no source
- [HIBR Hyperspectral Image (VQ)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N216.html)
