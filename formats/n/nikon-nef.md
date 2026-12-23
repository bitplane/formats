---
id: nikon-nef
name: "Nikon NEF"
also_known_as: []
kinds: ["camera raw"]
extensions: ["nef", "nrw"]
mime_types: []
platforms: []
developers: []
first_released: "1999"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nikon"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Nikon NEF

No description yet.

## How to recognise it

Names other tools give it: `Nikon raw image`.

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

- Description: <https://en.wikipedia.org/wiki/Nikon_D1>

## Samples

- [dexvert samples: nikon](https://sembiance.com/fileFormatSamples/image/nikon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- raw-pillow-opener no longer counts: Pillow's own page says it needs a rawpy version that cannot be installed on supported Python versions

## Sources

- Date: <https://en.wikipedia.org/wiki/Nikon_D1>
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/nikon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nikon.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 297
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
