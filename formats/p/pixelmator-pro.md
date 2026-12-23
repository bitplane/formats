---
id: pixelmator-pro
name: "Pixelmator Pro document"
also_known_as: ["PXD"]
kinds: ["raster and vector"]
extensions: ["pxd"]
mime_types: []
platforms: ["macOS"]
developers: ["Pixelmator Team", "Apple"]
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
needs: ["date", "samples"]
---

# Pixelmator Pro document

The file of Pixelmator Pro, a picture editor for the Mac. It keeps the layers, texts, shapes and effects. The older Pixelmator used [PXM](../p/pxm-pixelmator.md).

## How to recognise it

A folder that the Mac shows as one file. In it are `metadata.info` (an SQLite 3 database), `QuickLook` and usually `data`. When the folder has been packed for sending, the file is a ZIP archive with the same names (TrID, 10 files).

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [pxdlib](https://github.com/yunruse/pxdlib) (open source, Python) | reads and changes documents; made by studying files |
| Pixelmator Pro | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pxdlib: description of the .pxd format](https://github.com/yunruse/pxdlib/blob/production/docs/pxd/readme.md)

## Samples

None found yet.

## Original software

- [Pixelmator Pro](https://www.pixelmator.com/pro/), sold by Apple

## Related formats

- [PXM (Pixelmator)](../p/pxm-pixelmator.md)
- [Pixlr document](../p/pixlr-document.md): another format with the extension `.pxd`

## Technical specification

| Part | Contents |
|---|---|
| `metadata.info` | database with the tables `document_meta`, `document_info`, `document_layers`, `layer_tiles`, `layer_info` and `storable_info` |
| `data` | one file for each pixel layer |
| `QuickLook` | two small pictures, `Icon.tiff` and `Thumbnail.tiff` |

`document_layers` lists the layers with their kind and place in the tree. `layer_info` has the settings of each layer as pairs of a name and a value.

## Open questions and notes

None recorded yet.

## Sources

- <https://github.com/yunruse/pxdlib/blob/production/docs/pxd/readme.md>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Pixelmator Pro image`
- Date: no source
