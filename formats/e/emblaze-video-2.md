---
id: emblaze-video-2
name: "Emblaze Video 2"
also_known_as: ["EV2", "GEO Interactive video"]
kinds: ["video"]
extensions: ["ev2"]
mime_types: []
platforms: ["Java", "Web"]
developers: ["GEO Interactive Media Group"]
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
needs: ["date", "samples", "original software", "documentation"]
---

# Emblaze Video 2

A film for web pages, played by a small Java program without anything to install. The pictures are close to H.263, the sound is GSM as in mobile phones.

## How to recognise it

The text `GEO INTERACTIVE MEDIA GROUP`, then the bytes 0x1A, 2, 0, 0, 0.

## Versions and variants

- Files with the same text followed by plain GSM sound are Emblaze Audio, another format

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- dexvert, [`emblazeVideo2.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/emblazeVideo2/emblazeVideo2.txt): description from the Java player of 1998, with a reader beside it whose file says it was written by an AI program
- PNGCrushCS, [`FORMAT.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Emblaze/FORMAT.md): description
- The codes are those of the ITU-T standard H.263

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Emblaze and nothing fitting was found. The maker's site refuses automated readers, so it was not looked at.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 27 | `GEO INTERACTIVE MEDIA GROUP` |
| 27 | 1 | 0x1A |
| 28 | 4 | 2, 0, 0, 0 |
| 32 | 1 | 1: with sound |
| 33 | 1 | pictures in a second, the part before the point |
| 34 | 1 | the part after the point. 29 and 97 are 29.97, 7 and 5 are 7.5 |
| 35 | 1 | skipped by the player |
| 36 | 4 | size of all picture data, see below |
| 40 | 4 | size of all sound data, see below |
| 44 | | packets |

The two sizes have bytes a, b, c, d in an odd order: the described reader takes a + 256 × b + 65536 × c + 4096 × d.

**Packets** have a head of 4 bytes a, b, c, d. With sound a packet of pictures and one of sound take turns, beginning with pictures. The size of the data is a + 256 × b + 4096 × c + 65536 × (d & 127), as the player works it out. For small packets with c = d = 0 this is a normal number with the low byte first. The highest bit of d marks a place to start from. The data of all picture packets is one stream, and a picture can begin in the middle of a packet.

**Pictures.** The stream is read from the highest bit of a byte on. It is the stream of H.263 except for the head of a picture:

| Bits | Meaning |
| --- | --- |
| 22 | start, 0x20 |
| 20 | time of the picture, counted in pictures (H.263 has 8 bits) |
| 1 | 1 |
| 1 | 0 |
| 3 | flags for split screen, document camera and freeze |
| 3 | size: 1 128 × 96, 2 176 × 144, 3 352 × 288, 4 free, 5 240 × 176 |
| 13 + 13 | height and width, only with 4 |
| 1 | 0 whole picture, 1 with changes |
| 1 | long vectors (annex D of H.263) |
| 1 | arithmetic coding |
| 1 | advanced prediction (annex F) |
| 1 | with a second picture (PB) |
| 5 | factor |
| 1 | not used, and no bits follow it |
| 3 + 2 | only for PB |
| 1 | 1: 8 bits to skip and this bit again |

- A picture whose time isn't there is the last one shown again.
- The rows go from the bottom to the top.
- Number 31 in place of the row of parts (22 bits, 0x3F) ends the stream.
- If the height isn't a multiple of 16, the extra rows are at the top after turning the picture over.

**Sound:** GSM 06.10 with 33 bytes for 160 samples, 8000 in a second, one channel.

## Open questions and notes

- The description covers streams without arithmetic coding and PB pictures.
- PNGCrushCS wasn't compared.

## Sources

- Date: no source
- [`emblazeVideo2.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/emblazeVideo2/emblazeVideo2.txt)
- [`FORMAT.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Emblaze/FORMAT.md)
