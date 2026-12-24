---
id: panta-rhei-prz
name: "Panta Rhei PRZ"
also_known_as: ["PRZ"]
kinds: ["scientific or geospatial"]
extensions: [".prz"]
mime_types: []
platforms: []
developers: ["CEOS"]
first_released: "<=2023"
date_basis: "sourced limit: the release notes of RosettaSciIO, version 0.1, which had the reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Panta Rhei PRZ

Pictures and spectra from Panta Rhei, a program of CEOS for electron microscopes. The file is a ZIP file of Python arrays.

## How to recognise it

A ZIP file with the members `data.npy` and `meta_data.npy` or `meta_data_json.npy`.

## Versions and variants

Older files keep the notes as a pickled Python object. Reading such an object can run code, so files from strangers are a risk. Versions from 24.03 on write JSON text.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/pantarhei.rst) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pantarhei.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/pantarhei.rst), the notes of RosettaSciIO

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From RosettaSciIO's source. No second reader was found. The members are [NumPy NPY / NPZ](../n/numpy-npy.md) files:

| Member | Contents |
|---|---|
| `data` | the numbers, last dimension x, the one before it y |
| `meta_data_json` or `meta_data` | the notes |
| `file_format_version` | version, 2 |
| `data_model` | kind of data model |

The notes say what the numbers are (`type`, `content.types`) and give the size of a pixel (`device.calib`).

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/CHANGES.rst)
- Layout: [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/pantarhei/_api.py), the reader and writer
- [pantarhei.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/pantarhei.rst)
