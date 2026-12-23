---
id: kodak-dcr
name: "Kodak DCR"
also_known_as: []
kinds: ["camera raw"]
extensions: ["dcr"]
mime_types: []
platforms: []
developers: []
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kodakDCR"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Kodak DCR

No description yet.

## How to recognise it

Names other tools give it: `Kodak Digital Camera RAW image`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| abydosconvert | decodes the picture |
| darktable_cli | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://imagemagick.org/script/formats.php>

## Samples

- [dexvert samples: kodakDCR](https://sembiance.com/fileFormatSamples/image/kodakDCR/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- raw-pillow-opener no longer counts: Pillow's own page says it needs a rawpy version that cannot be installed on supported Python versions

## Sources

- Date: no source
- [dexvert: `src/format/image/kodakDCR.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kodakDCR.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 243
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
