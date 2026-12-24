---
id: canon-cinema-raw-light
name: "Canon Cinema RAW Light (CRM)"
also_known_as: ["CRM", "CRAW", "Cinema RAW", "RMF"]
kinds: ["video", "camera raw"]
extensions: ["crm", "rmf"]
mime_types: []
platforms: ["any"]
developers: ["Canon"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "official document"]
---

# Canon Cinema RAW Light (CRM)

Raw films of Canon's cinema cameras and of some of its photo cameras. The file is laid out like an MP4 film. The pictures are packed like those of the raw photos CR3.

## How to recognise it

`ftyp` at 4 and `crx ` at 8, like CR3 photos. A film has the text `CanonCRM` in the box `CNCV`, a photo has `CanonCR3`.

## Versions and variants

- HQ, ST and LT with different strength of the packing
- RMF: the older Cinema RAW with one file for each picture. It is laid out in another way, which isn't described here

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | finds the tracks, but doesn't unpack the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [Canon Cinema RAW Light (CRM)](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/CRM-SPEC.md) and [notes on the pictures](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/canon-cinema-raw-light.md): description
- [canon_cr3](https://github.com/lclevy/canon_cr3), description of CR3 with the [boxes of a CRM file](https://github.com/lclevy/canon_cr3/blob/b908ef32d73254ca8d7446158cd428e0f7f84159/output/crm.txt)

## Samples

None recorded yet.

## Original software

- Cinema RAW Development and Digital Photo Professional by Canon

## Related formats

- [MP4 and the ISO base media format](../m/mp4-iso-media.md) has the same boxes

## Technical specification

The boxes are those of [MP4 and the ISO base media format](../m/mp4-iso-media.md). This is special:

- In `moov` a box `uuid` with the name 85C0B687-820F-11E0-8111-F4CE462B6A48 holds Canon's facts: `CNCV` with the version, `CMT1` to `CMT4` with facts in the form of TIFF, `THMB` with a small picture.
- The track with the pictures has the packing `CRAW` in `stsd`. A box `CMP1` in it tells the true size, the size of the tiles, bits of a value, number of planes, pattern of the sensor, kind of the coding and number of the wavelet steps. `IAD1` tells the part of the sensor that is shown, with four numbers of 2 bytes at 16 of its data: left, top, right, bottom, all inside.
- Other tracks: up to four with plain sound (`twos`, high byte first), time code (`tmcd`) and facts for each picture (`CTMD`).

**Pictures** consist of tiles, planes and bands, whose heads start with FF 01, FF 02 and FF 03 (or FF 11, FF 12, FF 13). There are four planes for the four pixels of each square of 2 × 2 of the sensor.

In kind 0 the planes are the pixels. In **kind 3** they are Y, U, D and V, and with m = 2^(bits − 1):

```
red    = (1024 × (m + Y) + 1510 × V + 512) >> 10
g      = (1024 × (m + Y) − 168 × U − 585 × V) / 1024, rounded
green1 = (2 × g + D + 1) >> 1
green2 = (2 × g − D + 1) >> 1
blue   = (1024 × (m + Y) + 1927 × U + 512) >> 10
```

All are cut to the range of the bits.

## Open questions and notes

- How the bands are packed isn't described here. LibRaw reads the same packing in CR3 photos.

## Sources

- Date: no source
- [Canon Cinema RAW Light (CRM)](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/CRM-SPEC.md)
- [notes on the pictures](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/canon-cinema-raw-light.md)
- [canon_cr3](https://github.com/lclevy/canon_cr3)
- [boxes of a CRM file](https://github.com/lclevy/canon_cr3/blob/b908ef32d73254ca8d7446158cd428e0f7f84159/output/crm.txt)
