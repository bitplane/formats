---
id: delmic-hdf5
name: "Delmic HDF5"
also_known_as: ["Odemis HDF5"]
kinds: ["scientific or geospatial"]
extensions: ["h5"]
mime_types: []
platforms: []
developers: ["Delmic"]
first_released: "<=2024"
date_basis: "sourced limit: the release notes of RosettaSciIO, version 0.7, which added a reader"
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

# Delmic HDF5

Pictures and spectra of light given off under an electron beam (cathodoluminescence), saved by the instruments of Delmic in the container [HDF5](../h/hdf5.md).

## How to recognise it

An HDF5 file with groups named `Acquisition0`, `Acquisition1` and so on, each with a group `ImageData`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/delmic.rst) | reads the measurements and the survey pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [delmic.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/delmic.rst), the notes of RosettaSciIO

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From RosettaSciIO's source. No second reader was found.

| Item in an `Acquisition` group | Contents |
|---|---|
| `PhysicalData` | text and settings, such as `Title` and `ChannelDescription` |
| `ImageData/Image` | the numbers, with five dimensions: channel, time (or angle), z, y, x |
| other sets in `ImageData` | offset and step of each dimension |
| `SVIData` | hints for showing the picture |

The title tells what an acquisition is: a survey picture of the electron microscope, a spectrum for each point, a picture of the angles of the light for each point, or a picture of the light's decay over time.

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/CHANGES.rst)
- Layout: [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/delmic/_api.py), the reader
- [delmic.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/delmic.rst)
