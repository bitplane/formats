---
id: tap-tencent
name: "TAP (Tencent)"
also_known_as: []
kinds: ["raster"]
extensions: ["tap"]
mime_types: ["image/vnd.tencent.tap"]
platforms: []
developers: ["Tencent"]
first_released: "?2006"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "TAP (Tencent)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tencentTAP"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# TAP (Tencent)

TAP is a raster graphics and animation file format. It is associated with Tencent, the Chinese corporation responsible for the QQ social networking system.

## How to recognise it

Files begin with ASCII "`TAP0`".

Names other tools give it: `TAP (Tencent) bitmap`.

## Versions and variants

The header says how the pictures are packed: 1 for [JPEG](../j/jpeg.md) and 2 for H.264 video.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- <http://tu.qq.com/spec/image.vnd.tencent.tap-spec-en.txt>

### More links

- [Tencent](https://en.wikipedia.org/wiki/Tencent)

## Samples

- [dexvert samples: tencentTAP](https://sembiance.com/fileFormatSamples/image/tencentTAP/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): one of the two ways the pictures are packed

## Technical specification

All numbers have 32 bits, low byte first. After `TAP0` come the width, the height, the packing and the number of pictures. The time to show each picture follows, in thousandths of a second. Then comes the number of data blocks, with a number and a size for each. The blocks follow, filled up to a multiple of four bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TAP_(Tencent)), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- <https://tu.qq.com/spec/image.vnd.tencent.tap-spec-en.txt>
