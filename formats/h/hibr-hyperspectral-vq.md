---
id: hibr-hyperspectral-vq
name: "HIBR hyperspectral image (VQ)"
also_known_as: ["VQ"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["vq"]
mime_types: []
platforms: ["Windows"]
developers: ["MacDonald Dettwiler (MDA)", "Canadian Space Agency"]
first_released: "<=2000"
date_basis: "sourced limit: a brochure that describes the program"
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

A compressed picture with many narrow colour bands. A codebook holds typical spectra, and every pixel is only the number of the spectrum that fits it best. VQ stands for vector quantisation. HIBR is the Hyperspectral Image Browser of the Canadian firm MacDonald Dettwiler (MDA), a program for looking through large collections of such pictures over the Web. The Canadian Space Agency held the patent on the packing and licensed it to MDA.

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

The Hyperspectral Image Browser (HIBR) by MDA, about 2000. It was meant for the keepers of picture archives, and no copy was found. What is known of today's reader and the one before it:

- [CATALYST Professional](https://catalyst.earth/about/), by PCI Geomatics: closed; the page has a form to ask for a free trial
- Geomatica 9, an earlier program of the same maker. No copy was found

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

- Geomatica 9 had a compression for hyperspectral pictures that was [made together with the Canadian Space Agency](https://geospatialworld.net/news/hyperspectral-innovation-and-csa-data-compression-exclusive-in-new-geomatica-9/). Whether that is this format isn't known.
- Web searches found no other description.

## Sources

- Date, name and makers: [Space technologies: investing in our future](https://archive.org/details/micro_IA40243306_0013), a brochure of the Canadian Space Agency, dated 2000 by the library that scanned it; page 25
- [HIBR Hyperspectral Image (VQ)](https://catalyst.earth/catalyst-system-files/professional-help/references/gdb_r/gdb3N216.html)
- [CATALYST, about](https://catalyst.earth/about/)
- [Geospatial World, Geomatica 9](https://geospatialworld.net/news/hyperspectral-innovation-and-csa-data-compression-exclusive-in-new-geomatica-9/)
