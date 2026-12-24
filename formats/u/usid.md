---
id: usid
name: "Universal Spectroscopic and Imaging Data"
also_known_as: ["USID", "h5USID"]
kinds: ["scientific or geospatial"]
extensions: [".h5", ".hdf5"]
mime_types: []
platforms: []
developers: ["Suhas Somnath", "Chris R. Smith"]
first_released: "<=2017"
date_basis: "sourced limit: the date on the description of the model"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Universal Spectroscopic and Imaging Data

A layout for measurements of any shape inside [HDF5](../h/hdf5.md), from a single picture to a scan with a whole spectrum series at each point. All of them are kept as one table: a row for each position, a column for each setting.

## How to recognise it

An HDF5 file with a data set that has the attributes `quantity`, `units`, `Position_Indices`, `Position_Values`, `Spectroscopic_Indices` and `Spectroscopic_Values`.

## Versions and variants

For data that is a plain block with N dimensions, the authors advise their other layout, NSID.

## What opens it

| Program | What it does |
|---|---|
| [pyUSID](https://pycroscopy.github.io/pyUSID/) | reads and writes, the authors' package |
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/usid.rst) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [USID in HDF5](https://pycroscopy.github.io/USID/h5_usid.html), the authors' description of the file
- [The model](https://pycroscopy.github.io/USID/usid_model.html), the thought behind it, dated August 2017

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the authors' description. The main data set is a table with two dimensions, positions and settings. Its four attributes point to four small tables:

| Table | Shape | Contents |
|---|---|---|
| `Position_Indices` | positions, dimensions | whole numbers from 0, 32-bit |
| `Position_Values` | positions, dimensions | the same places in real units, 32-bit floats |
| `Spectroscopic_Indices` | dimensions, settings | whole numbers from 0, 32-bit |
| `Spectroscopic_Values` | dimensions, settings | the settings in real units, 32-bit floats |

Each small table has the attributes `labels` and `units`, one text for each dimension. The dimension that changes fastest comes first. A picture of 256 by 128 points is a table with 32768 rows and one column. To draw it, take the sizes from the index table and fold the rows.

Groups are named `Measurement_000`, and `Channel_000` inside them. Results of a calculation go into a group with the name of the source and of the process.

## Open questions and notes

None recorded yet.

## Sources

- Authors: [about USID](https://pycroscopy.github.io/USID/about.html)
- [USID in HDF5](https://pycroscopy.github.io/USID/h5_usid.html)
- [The model](https://pycroscopy.github.io/USID/usid_model.html)
