---
id: ota-bitmap
name: "OTA bitmap"
also_known_as: ["OTB", "Over the Air Bitmap"]
kinds: ["raster"]
extensions: ["otb"]
mime_types: []
platforms: ["mobile phones"]
developers: ["Nokia"]
first_released: "<=2000"
date_basis: "sourced limit: Nokia's specification of 18 December 2000 describes it; our estimate without a source: about 1997"
registry_ids:
  just_solve: "OTA bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["otaBitmap"]
opened_by: "library"
status: researched
needs: ["date"]
---

# OTA bitmap

Small black and white pictures that Nokia made for sending to mobile phones in text messages (SMS). They belong to its Smart Messaging rules.

## How to recognise it

There is no real signature. A simple file begins with `00`, the width, the height and `01`. The usual sizes are 72×28 for picture messages and 72×14 for operator logos. The extension is `.otb`. The same bytes may also be written as text, in hexadecimal.

Names other tools give it: `Nokia OTA bitmap :otb:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Smart Messaging 3.0.0 | 18 December 2000 | The revision that was read; older ones were not found | [Nokia](https://web.archive.org/web/20151028024229/https://www.csoft.co.uk/documents/sms3_0_0.pdf) (archived copy) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes (OTB) |
| image-extras | reads and writes |
| wuimg | decodes the picture |
| GIMP | used by dexvert to convert |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Smart Messaging Specification 3.0.0](https://web.archive.org/web/20151028024229/https://www.csoft.co.uk/documents/sms3_0_0.pdf), Nokia (archived copy)
- [Wikipedia: OTA bitmap](https://en.wikipedia.org/wiki/OTA_bitmap)

## Samples

- [dexvert samples: otaBitmap](https://sembiance.com/fileFormatSamples/image/otaBitmap/)

## Original software

None recorded yet.

## Related formats

- [Nokia operator logo](../n/nokia-operator-logo.md), [Nokia picture message](../n/nokia-picture-message.md): files for the same phones
- [WBMP](../w/wbmp.md): another small format for phones

## Technical specification

The header has four bytes: a byte with flags, the width, the height, and the number of colours, which is 1. With a flag set, the width and height take two bytes each. The flags leave room for grey and colour, but this was never fully defined.

The pixels take one bit each, and 1 is black. According to Wikipedia, a row does not begin on a new byte.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [Smart Messaging Specification 3.0.0](https://web.archive.org/web/20151028024229/https://www.csoft.co.uk/documents/sms3_0_0.pdf)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/OTA_bitmap), CC0
- [dexvert: `src/format/image/otaBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/otaBitmap.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 300
- <https://en.wikipedia.org/wiki/OTA_bitmap>
- [image-extras: `src/otb.rs`](https://github.com/image-rs/image-extras/blob/5bd13ba53dc17e0e24af991cca849161427f863a/src/otb.rs)
