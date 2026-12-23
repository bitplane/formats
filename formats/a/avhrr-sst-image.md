---
id: avhrr-sst-image
name: "AVHRR SST image"
also_known_as: ["SST"]
kinds: ["scientific or geospatial"]
extensions: ["sst"]
mime_types: []
platforms: []
developers: []
first_released: "~1981"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# AVHRR SST image

A picture made from AVHRR, an instrument on weather satellites. By its extension it shows the temperature of the sea's surface (sea surface temperature). Which program made it was not found.

## How to recognise it

The file starts `D5 C8 00 01 00 03 00 01` and eight zero bytes, in the 30 files TrID used. The extension is `.sst`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView (closed) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [AVHRR NOAA Level 1b](../a/avhrr-noaa-level-1b.md): the instrument's raw data

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has an entry with this name that expects the letters `AVHR`. It gives no source, and TrID's files start differently, so it is not used here.

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 23
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AvhrrImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AvhrrImage)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AVHRR satellite bitmap`
