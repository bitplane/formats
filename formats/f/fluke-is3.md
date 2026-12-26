---
id: fluke-is3
name: "Fluke IS3 thermal video"
also_known_as: []
kinds: ["video", "scientific or geospatial"]
extensions: ["is3"]
mime_types: []
platforms: []
developers: ["Fluke"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# Fluke IS3 thermal video

Video from a Fluke thermal camera. The file is a [Matroska](../m/matroska.md) file with two video tracks: what an ordinary camera sees, and the readings of the heat sensor in a packing of Fluke's own. The packing hasn't been worked out in full.

## How to recognise it

A Matroska file with a track whose codec name is `V_FLUKE/HUFF`, and an attached file named `FlukeAttachments.gpbenc`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Fluke SmartView, Fluke Connect | The maker's own programs |
| [Fluke Thermal Reader](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/README.md) | Takes out the ordinary video track and the camera data, not the heat track (Python, written with help from an AI tool) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

[Notes on the video codec](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/docs/is3_video_codec_notes.md) by the author of Fluke Thermal Reader. They come from one file of one camera, a Ti480P, compared with an export of its temperatures.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Fluke IS2 thermal image](../f/fluke-is2.md): single pictures from the same cameras.
- [Matroska and WebM](../m/matroska.md): the container.

## Technical specification

| Part | Content |
|---|---|
| Track 1 | H.264 video, 640×480 |
| Track 2 | Codec `V_FLUKE/HUFF`, given as 640×481 |
| Attached file | `FlukeAttachments.gpbenc`, camera and calibration data in the form that [Fluke IS2 thermal image](../f/fluke-is2.md) uses |

Every ninth picture of the heat track is a full one. The others hold changes.

One picture of the heat track starts like this. Numbers are 16 bits, signed, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `01 01` for a full picture, `00 01` for one with changes |
| 2 | 2 | N, number of codes |
| 4 | 6 × N | For each code: value, code, length in bits |
| 4 + 6 × N | rest | Bits packed with these Huffman codes |

The bits of each code have to be reversed. The codes then form a complete set, in which no code is the start of another. That was checked on one full picture with 109 codes.

## Open questions and notes

- Nobody has shown how the unpacked values become pixels. The notes list the orders and predictions that were tried without a match.
- Pictures with only two codes don't fit the table above: the lengths come out as 0 and −1.
- The 481st row may be a head of the kind that `IR.data` has in [Fluke IS2 thermal image](../f/fluke-is2.md). That is a guess of this page.
- Still to find: how the unpacked numbers become pixels

## Sources

- Date: no source
- [README of Fluke Thermal Reader](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/README.md)
- [is3_parser.py](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/fluke_thermal_reader/is3_parser.py)
- [Notes on the video codec](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/docs/is3_video_codec_notes.md)
