---
id: essential-ftir-plot-layout
name: "Essential FTIR plot layout"
also_known_as: ["Essential FTIR print template"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["eftir_layout"]
mime_types: []
platforms: ["Windows"]
developers: ["Operant LLC"]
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
needs: ["date", "samples", "specification"]
---

# Essential FTIR plot layout

Page layouts of Essential FTIR (eFTIR), a Windows program for infrared and other light spectra. A layout says where the spectra, their legend, tables, texts and pictures such as a logo go on a printed page. The manual calls it a print template.

## How to recognise it

By TrID's list, made from 4 files, it is an XML file with the element `<eftir_plot_layout>`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Essential FTIR (Windows, closed) | makes and changes layouts in its Print Template Editor, and prints with them |

## Documentation

- [Manual of Essential FTIR](https://www.essentialftir.com/dnload2/EssentialFTIR_manual.pdf) (PDF), chapter 7, "Printing and Print Templates": what a template can hold, not how it is stored
- [Displaying and printing spectra](https://www.essentialftir.com/plot.html) on the maker's site
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/eftir_layout.trid.xml), from 4 files

## Samples

None found on its own. The manual says that a default template is installed with the program.

## Original software

- [Essential FTIR](https://www.essentialftir.com/download.shtml) at the maker's site, with a version to try for 30 days

It was not opened for this page.

## Related formats

None known.

## Technical specification

XML text, so a file can be read as it is. The names of the elements aren't described anywhere that was found. By the manual, a template can have these parts:

| Part | What it shows |
|---|---|
| spectral display box | the spectra |
| text box | a text of the user's own |
| graphics box | a picture |
| legend | names of the spectra |
| File Information table | facts about the files |

It also keeps the size and the orientation of the page.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Manual of Essential FTIR](https://www.essentialftir.com/dnload2/EssentialFTIR_manual.pdf)
- [Displaying and printing spectra](https://www.essentialftir.com/plot.html)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/eftir_layout.trid.xml)
