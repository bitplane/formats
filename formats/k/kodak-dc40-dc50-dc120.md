---
id: kodak-dc40-dc50-dc120
name: "Kodak DC40/DC50/DC120 (KDC)"
also_known_as: []
kinds: ["camera raw"]
extensions: ["kdc"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kodakKDC"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Kodak DC40/DC50/DC120 (KDC)

No description yet.

## How to recognise it

Names other tools give it: `Kodak Digital Camera RAW image (DC serie)`, `Kodak Digital Camera RAW image (EasyShare serie)`, `image/x-kodak-kdc`, `Kodak DC120 Digital Camera :kdc:`.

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

- [dexvert samples: kodakKDC](https://sembiance.com/fileFormatSamples/image/kodakKDC/)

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
- [dexvert: `src/format/image/kodakKDC.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kodakKDC.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 240
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
