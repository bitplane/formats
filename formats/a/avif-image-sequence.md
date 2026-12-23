---
id: avif-image-sequence
name: "AVIF image sequence"
also_known_as: ["AVIFS"]
kinds: ["animation"]
extensions: ["avifs"]
mime_types: ["image/avif-sequence"]
platforms: []
developers: ["Alliance for Open Media"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# AVIF image sequence

A moving picture in the AVIF format: a row of pictures packed with the AV1 video method.

## How to recognise it

The file has `ftypavis` at offset 4. The extension is `.avif` or `.avifs`.

## Versions and variants

See [AVIF](../a/avif.md), which has the same versions.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AV1 Image File Format](https://aomediacodec.github.io/av1-avif/), sections 3 and 6.3

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [AVIF](../a/avif.md): the same format for still pictures

## Technical specification

From the AVIF specification. The pictures are stored in a track, as in a video file, whose handler is `pict`. Each picture is one AV1 temporal unit. The brand `avis` marks files with such a track.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AVIF>
- [AV1 Image File Format](https://aomediacodec.github.io/av1-avif/)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AV1 Image File Format Sequence bitmap`
