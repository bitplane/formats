---
id: nexus-data-format
name: "NeXus"
also_known_as: ["NXS"]
kinds: ["scientific or geospatial"]
extensions: [".nxs", ".nx5", ".h5", ".hdf"]
mime_types: []
platforms: []
developers: ["NeXus International Advisory Committee"]
first_released: "1995"
date_basis: "the history in the NeXus manual, which says when the name was chosen"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# NeXus

A shared layout for measurements with neutrons, X-rays and muons, inside [HDF5](../h/hdf5.md) or, in old files, [HDF4](../h/hdf4.md). It says how the groups are named and which numbers to draw first, so a program can show a picture without knowing the instrument.

## How to recognise it

An HDF5 or HDF4 file in which groups have an attribute `NX_class`, such as `NXentry` and `NXdata`.

## Versions and variants

Early files are HDF4, later ones HDF5. Three ways exist to mark the numbers to draw; the third was approved in 2014. Definitions for single methods ("application definitions") say which fields must be there.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/nexus.rst) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NeXus manual](https://manual.nexusformat.org/introduction.html), by the committee
- [Physical file format](https://manual.nexusformat.org/fileformat.html) and [rules for data](https://manual.nexusformat.org/datarules.html) in it

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the manual. The groups form a tree, each with its class in `NX_class`:

| Class | Contents |
|---|---|
| `NXentry` | one measurement |
| `NXdata` | numbers to draw, with their axes |
| `NXinstrument`, `NXdetector` | the instrument and its parts |
| `NXsample` | the sample |

To find the picture, start at the root and follow the attribute `default`: it names an `NXentry`, and there again it names an `NXdata`. In the `NXdata` group the attribute `signal` names the data set to draw, and `axes` names one data set for each dimension. In older files `signal` = 1 is an attribute of the data set itself. A further attribute, `interpretation`, can say that the last dimensions are an `image` or a `spectrum`. Units are an attribute `units` of each data set.

## Open questions and notes

None recorded yet.

## Sources

- Date: [history in the manual](https://manual.nexusformat.org/history.html)
- [NeXus manual](https://manual.nexusformat.org/introduction.html)
- [Physical file format](https://manual.nexusformat.org/fileformat.html)
- [rules for data](https://manual.nexusformat.org/datarules.html)
