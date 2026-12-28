---
id: ge-amorphous-silicon-detector
name: "GE amorphous silicon detector image"
also_known_as: ["GE a-Si Angio", "ADEPT image"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["General Electric"]
first_released: "<=2007"
date_basis: "sourced limit: the first year in the copyright line of FabIO's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# GE amorphous silicon detector image

X-ray pictures from a flat amorphous silicon detector of General Electric, made for medical angiography and also used for diffraction at synchrotrons. One file can hold many frames.

## How to recognise it

The file starts with `ADEPT`. Some files from the Advanced Photon Source have a first part of zeros instead, see below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/GEimage.py) | reads |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/ge.rs) | reads; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GEimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/GEimage.py), FabIO's reader, with the whole list of header fields
- [ge.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/ge.rs), the reader of dioptrin-io

## Samples

None recorded yet.

## Original software

Not found. The detector and its computer write the files. The titles of archive.org were searched for "General Electric", "GE Medical" and "amorphous silicon", for programs only.

## Related formats

None known.

## Technical specification

From the two readers. All numbers are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 10 | `ADEPT` |
| 10 | 2 | header version, 8001 |
| 12 | 4 | size of the standard header |
| 16 | 2 | version of the user's header |
| 18 | 4 | size of the user's header |
| 22 | 2 | number of frames |
| 24 | 2 | rows |
| 26 | 2 | columns |
| 28 | 2 | bits per pixel |
| 30 | 20 | date |
| 50 | 20 | time |

More fields about the exposure follow. The frames start after both headers and stand one after another, as whole numbers without a sign.

**Files without a header.** After an update in 2018, detectors at the Advanced Photon Source wrote a header of 8192 zero bytes. FabIO then takes frames of 2048 x 2048 pixels with 16 bits and counts them from the size of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [GEimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/GEimage.py)
- [ge.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/ge.rs)
