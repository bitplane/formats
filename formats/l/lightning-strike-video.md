---
id: lightning-strike-video
name: "Lightning Strike Video"
also_known_as: ["LSVX", "LSVC", "LSVM"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: []
developers: ["Espre Solutions"]
first_released: ""
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions"]
---

# Lightning Strike Video

A video codec for calls over the internet, by Espre Solutions. It is based on H.263, but some key frames are packed with wavelets.

## How to recognise it

By the codec name in the video file: `LSVC`, `LSVM` or `LSVX`. The first frame often has the text `lsvx2.0` or `lsvxv2.0` near its start.

## Versions and variants

The three names stand for steps in its development. What changed was not found.

## What opens it

No open reader was found.

## Documentation

- [MultimediaWiki: Lightning Strike Video Codec](https://wiki.multimedia.cx/index.php/Lightning_Strike_Video_Codec): the frames, the wavelet coding and its tables
- [Kostya's blog: Looking again at LSVX](https://codecs.multimedia.cx/2022/11/looking-again-at-lsvx/) (2022)

## Samples

- [Samples of the MPlayer project](http://samples.mplayerhq.hu/V-codecs/LSV/)

## Original software

None found yet.

## Related formats

- [Lightning Strike](../l/lightning-strike.md): a still picture format with the same name

## Technical specification

From MultimediaWiki and the blog. Each frame begins with 5 bytes. The second is the kind of frame:

| Second byte | Meaning |
|---|---|
| 01, 08, 09 | normal frame |
| 05 | skipped frame; no more data |

If the first two bytes are `78 01`, eight more bytes follow the header. They usually hold the version text. In this kind the third byte is the line where the picture starts, and the fourth is the colour for the rest.

Then comes an H.263 frame. If its picture code is 7, which H.263 doesn't use, the frame is a wavelet picture instead. Its bands are coded bit by bit with fixed tables of chances, chosen from the bits before. The wiki page has the tables.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://wiki.multimedia.cx/index.php/Lightning_Strike_Video_Codec>
- <https://codecs.multimedia.cx/2022/11/looking-again-at-lsvx/>
