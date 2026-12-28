---
id: ebraille
name: "eBraille"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ebrl"]
mime_types: ["application/ebrl+zip"]
platforms: ["any"]
developers: ["DAISY Consortium"]
first_released: "2025"
date_basis: "sourced: version 1.0 of August 2025"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: []
---

# eBraille

Books in braille for reading devices, with pictures that can be felt. It is a kind of EPUB 3. The text flows to the size of the display, and headings, tables and links work as in other electronic books.

## How to recognise it

A ZIP file with the ending `.ebrl`. The entry `mimetype` has the text `application/epub+zip`, as in EPUB. The type on the web is `application/ebrl+zip`.

## Versions and variants

A publication can also be a set of files on the web, without the ZIP.

## What opens it

| Program | What it does |
|---|---|
| [DAISY Pipeline](https://daisy.org/activities/standards/ebraille/) (Windows, Mac) | makes eBraille from Word and DTBook files |
| [eBraille Checker](https://github.com/daisy/ebraille-checker/releases/latest) (Java) | checks files |
| [BRF to eBRL Converter](https://www.aph.org/product/brf-to-ebrl-converter/) by the American Printing House (Windows) | makes eBraille from BRF files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- DAISY Consortium: [eBraille 1.0](https://daisy.org/s/ebraille/1.0/FINAL-ebraille-20250814/), 14 August 2025
- DAISY Consortium: [eBraille](https://daisy.org/activities/standards/ebraille/), an overview with programs

## Samples

- [Braille Monitor](https://nfb.org/resources/publications-and-media/braille-monitor/early-access-articles/read-braille-monitor), a magazine of the National Federation of the Blind: six issues of 2026, for example [November](https://nfb.org/sites/default/files/2026-11/Nov_2026_Braille_Monitor.ebrl)

None of them was opened for this page.

## Original software

None recorded yet.

## Related formats

- [Braille raster](../b/braille-raster.md): pictures made of braille dots

## Technical specification

The parts are those of EPUB 3: a package file with the title, the list of all files and the order of reading, and pages in XHTML.

**Pictures to feel** may be SVG, PNG, JPEG or PDF. Reading programs must support PDF, too, or hand the picture to another program. The package file names the formats in `a11y:tactileGraphics`, the most used first, or `none`:

`<meta property="a11y:tactileGraphics">PNG, PDF</meta>`

SVG pictures must stand inside a page or be named there. They can't be a page of their own.

## Open questions and notes

- One example in the text of the standard has `false` where the rule asks for `none`.

## Sources

- Date: <https://daisy.org/s/ebraille/1.0/FINAL-ebraille-20250814/>
- [eBraille 1.0](https://daisy.org/s/ebraille/1.0/FINAL-ebraille-20250814/)
- [eBraille](https://daisy.org/activities/standards/ebraille/)
