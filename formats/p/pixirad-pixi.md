---
id: pixirad-pixi
name: "Pixirad Pixi image"
also_known_as: ["PiXi", "Pixirad-1 data"]
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Pixirad Imaging Counters"]
first_released: "<=2015"
date_basis: "sourced limit: the change log of FabIO, whose version 0.2.0 added a reader"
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

# Pixirad Pixi image

Frames from the photon counting X-ray detectors of Pixirad Imaging Counters, always 476 x 512 pixels.

## How to recognise it

The file starts with the bytes `0A B8 03 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/pixiimage.py) | reads |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/pixi.rs) | reads; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pixiimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/pixiimage.py), FabIO's reader
- [pixi.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/pixi.rs), the reader of dioptrin-io

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing, the maker's site pixirad.com no longer exists, and the web archive's list of it has no program.

## Related formats

None known.

## Technical specification

From the two readers. All numbers are little-endian.

The file is a chain of frames without a header of its own. Each frame has these parts:

| Offset in the frame | Size | Contents |
|---|---|---|
| 0 | 4 | 243722, which is the size of the rest of the frame in 16-bit numbers |
| 4 | 20 | not known |
| 24 | 487424 | the pixels, 16 bits without a sign, 476 in a row, 512 rows |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Changelog.rst](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/doc/source/Changelog.rst)
- [pixiimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/pixiimage.py)
- [pixi.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/pixi.rs)
