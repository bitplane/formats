---
id: aimg-ai-media-format
name: "AIMG"
also_known_as: ["AI Media Image"]
kinds: ["raster"]
extensions: ["aimg"]
mime_types: ["image/prs.aimg"]
platforms: []
developers: ["AI Media Format"]
first_released: "2026"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# AIMG

A PNG picture with one extra block that says it was made by an AI model: which model, when and from which prompt (as a checksum). A signature can prove that nothing was changed. Every PNG reader can show the picture.

## How to recognise it

A PNG signature, 89 50 4E 47 0D 0A 1A 0A, and a chunk `aiMg` right before the last chunk `IEND`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Older marking | The text `AIMG` and a length with the low byte first; still read by the maker's program | the maker's source |
| 1.0 | A PNG chunk | the maker's documents |
| In JPEG | The maker's program can also put the record in a JPEG file, in an APP1 segment that begins `AIMG` | the maker's source |

## What opens it

| Program | What it does |
|---|---|
| media-engine (Rust) | the maker's program; reads, writes and checks the record; public source |
| Any PNG reader | shows the picture, not the record |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AIMG specification](https://github.com/ai-mf/media-engine/blob/4b163f14de36599581cd847d2e39ed8ec9881ca7/spec/aimg.md): the PNG chunk and its place.
- [Specification of the whole family](https://github.com/ai-mf/media-engine/blob/4b163f14de36599581cd847d2e39ed8ec9881ca7/spec/ai-media-format.md): the record, the checksum and the signature, also for sound and video.
- [The maker's image program](https://github.com/ai-mf/media-engine/blob/4b163f14de36599581cd847d2e39ed8ec9881ca7/codecs/image_codec/src/lib.rs) and its [record](https://github.com/ai-mf/media-engine/blob/4b163f14de36599581cd847d2e39ed8ec9881ca7/aimf_core/src/container.rs): what is really written.
- [Registration of `image/prs.aimg`](https://www.iana.org/assignments/media-types/image/prs.aimg): July 2026.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md), the format underneath.

## Technical specification

From the maker's source, which differs from the written specification in places.

The chunk `aiMg` holds a length (4 bytes, high byte first) and then a record in CBOR, a binary form of JSON:

| Field | Meaning |
| --- | --- |
| `version` | 1 |
| `media_type`, `encoding`, `payload_type` | What the file holds |
| `metadata` | See below |
| `hash` | 32 bytes, SHA-256 |

`metadata` has a mark that the content is made by AI, the name and version of the model, an SHA-256 checksum of the prompt (32 bytes, optional), the kind of content (`image`, `audio` or `video`), the layout of the data (such as `rgb8`), width, height, sample rate, sound channels, frames per second and the time in seconds since 1970. If the file is signed, the Ed25519 signature and the public key are here too.

The checksum covers the mark, the model's name and version, the prompt's checksum, the kind of content, the layout, the record's `encoding`, width, height, sample rate, channels, frames per second and the time, one after the other with numbers low byte first and missing values left out, and then the picture data. The signature covers the record without the signature and the key.

## Open questions and notes

- The registration names 41 49 4D 47 (`AIMG`) as the first bytes. By the specification and the program, the file begins like any PNG file.
- The specification has the picture data and the signature as fields of the record itself. The program leaves the picture data out and keeps the signature in `metadata`.
- The specification of the chunk says nothing about the length in front of the record.

## Sources

- [AIMG specification](https://github.com/ai-mf/media-engine/blob/4b163f14de36599581cd847d2e39ed8ec9881ca7/spec/aimg.md)
- [Specification of the whole family](https://github.com/ai-mf/media-engine/blob/4b163f14de36599581cd847d2e39ed8ec9881ca7/spec/ai-media-format.md)
- [The maker's image program](https://github.com/ai-mf/media-engine/blob/4b163f14de36599581cd847d2e39ed8ec9881ca7/codecs/image_codec/src/lib.rs)
- [record](https://github.com/ai-mf/media-engine/blob/4b163f14de36599581cd847d2e39ed8ec9881ca7/aimf_core/src/container.rs)
- [Registration of `image/prs.aimg`](https://www.iana.org/assignments/media-types/image/prs.aimg)
