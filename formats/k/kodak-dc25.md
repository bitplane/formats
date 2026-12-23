---
id: kodak-dc25
name: "Kodak DC25 (K25)"
also_known_as: []
kinds: ["camera raw"]
extensions: ["k25"]
mime_types: []
platforms: []
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kodakK25"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Kodak DC25 (K25)

No description yet.

## How to recognise it

Names other tools give it: `Kodak DC25 Digital Camera image`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://imagemagick.org/script/formats.php>

## Samples

- [dexvert samples: kodakK25](https://sembiance.com/fileFormatSamples/image/kodakK25/)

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
- [dexvert: `src/format/image/kodakK25.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kodakK25.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 241
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
