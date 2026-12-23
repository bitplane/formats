---
id: metamorph-stack
name: "MetaMorph Stack"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["stk"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MetaMorph Stack"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# MetaMorph Stack

MetaMorph Stack (STK) is microscope image format associated with the MetaMorph software from Molecular Devices. It is based on [TIFF](../t/tiff.md).

## How to recognise it

[TIFF](../t/tiff.md) tag 33629 (UIC2Tag) is present.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |
| Bio-Formats | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Bio-Formats](http://www.openmicroscopy.org/site/products/bio-formats)

## Documentation

- [MetaMorph® STK and TIFF file formats](http://support.meta.moleculardevices.com/docs/t10243.pdf) → [MetaMorph Stack (STK) Image File Format](ftp://ftp.meta.moleculardevices.com/support/stack/STK.doc) (MS Word format)

## Samples

- <ftp://ftp.meta.moleculardevices.com/support/stack/> → [smstk.zip](ftp://ftp.meta.moleculardevices.com/support/stack/smstk.zip), etc.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- through TIFF only the first plane of the stack opens

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MetaMorph_Stack), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- ::
