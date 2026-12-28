---
id: nanoscan-spm-xml
name: "NanoScan SPM data (XML)"
also_known_as: ["SwissProbe XML"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["xml"]
mime_types: []
platforms: []
developers: ["NanoScan"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# NanoScan SPM data (XML)

Scans from the scanning probe microscopes of the Swiss firm NanoScan. The file is an XML text, with the measured values as Base64 inside it.

## How to recognise it

After `<?xml` comes the element `scan`, with the namespace `http://www.swissprobe.com/SPM` or `http://www.nanoscan.ch/SPM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gwyddion: `nanoscan.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/nanoscan.c), in a copy of its source on GitHub: the elements that matter for the pictures.

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web archive's list of nanoscan.ch were searched, and today's site of the maker offers no program for its microscopes.

## Related formats

- [NanoScanTech NSTDAT](../n/nanoscantech-nstdat.md) comes from a different firm with a similar name.

## Technical specification

All data is under `/scan/vector/contents`. Most values sit in one more element inside, `<v>`.

| Element | Contents |
| --- | --- |
| `size/contents/fast_axis`, `slow_axis` | width and height in pixels |
| `area/contents/unit`, and `size/contents/fast_axis`, `slow_axis` in it | size of the area with its unit |
| `axis/vector/contents` | description of each axis: `name`, `unit`, `display_unit`, `display_scale`, `start`, `stop` |
| `direction/vector/contents/name` | `forward` or `backward` |
| `direction/vector/contents/channel/vector/contents` | one picture: `name`, `unit`, `data` |
| `instrumental_parameters` | settings of the microscope |

`data` is Base64 text. It gives 32-bit floats, width × height of them, bottom row first. Gwyddion takes them in the byte order of the computer it runs on, which in practice means low byte first.

## Open questions and notes

None recorded yet.

## Sources

- [Gwyddion: `nanoscan.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/nanoscan.c)
