---
id: minolta-mrw
name: "Minolta MRW"
also_known_as: []
kinds: ["camera raw"]
extensions: ["mrw"]
mime_types: []
platforms: []
developers: []
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mrw"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Minolta MRW

No description yet.

## How to recognise it

Names other tools give it: `Minolta RAW`, `Minolta Dimage camera raw`, `Minolta Dimage RAW image`, `image/x-minolta-mrw`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| LibRaw | decodes the picture |
| abydosconvert | decodes the picture |
| darktable_cli | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Minolta_Dimage_7_series>

## Samples

- [dexvert samples: mrw](https://sembiance.com/fileFormatSamples/image/mrw/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Minolta_Dimage_7_series>
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/mrw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mrw.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 281
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
