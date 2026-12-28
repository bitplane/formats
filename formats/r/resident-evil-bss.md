---
id: resident-evil-bss
name: "Resident Evil background (BSS)"
also_known_as: ["BSS"]
kinds: ["raster"]
extensions: ["bss"]
mime_types: []
platforms: ["PlayStation"]
developers: []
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
needs: ["date", "developer", "samples"]
---

# Resident Evil background (BSS)

The backgrounds of the first three Resident Evil games on the PlayStation. One file has a picture for each camera of a room. Each picture is a single frame of PlayStation video (MDEC).

## How to recognise it

No mark for the file as a whole. Bytes 2 and 3 of a picture are `00 38`. The size is a multiple of 32,768 bytes in Resident Evil 1, and of 65,536 bytes in Resident Evil 2 and 3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Tool Hazard](https://github.com/mehrqarox/Tool_Hazard) (Windows, source on GitHub) | shows the pictures and writes PNG or BMP |

## Documentation

- [Tool Hazard, `BssCodec.cs`](https://github.com/mehrqarox/Tool_Hazard/blob/bacf1dcb1709efcae1d4a9c45942fc80666717ed/Biohazard/BSS/BssCodec.cs): source of the reader
- [Tool Hazard, `BssViewerForm.cs`](https://github.com/mehrqarox/Tool_Hazard/blob/bacf1dcb1709efcae1d4a9c45942fc80666717ed/Forms/BssViewerForm.cs): how the file is cut into pictures

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PlayStation STR video](../p/playstation-str-video.md): video with the same kind of compression
- [Resident Evil EMD model](../r/resident-evil-emd.md): models of the same games

## Technical specification

From the source of Tool Hazard. The file is a row of pictures, each in a piece of fixed size: 0x8000 bytes in the first game, 0x10000 bytes in the second and third. The size in pixels is not in the file: the tool uses 320 × 240.

Each picture is packed with codes of variable length. The number 0x3800 at offset 2 marks this kind of data. Unpacked, it gives the input of the video chip of the PlayStation (MDEC), in blocks of 16 × 16 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Tool Hazard, `BssCodec.cs`](https://github.com/mehrqarox/Tool_Hazard/blob/bacf1dcb1709efcae1d4a9c45942fc80666717ed/Biohazard/BSS/BssCodec.cs)
- [Tool Hazard, `BssViewerForm.cs`](https://github.com/mehrqarox/Tool_Hazard/blob/bacf1dcb1709efcae1d4a9c45942fc80666717ed/Forms/BssViewerForm.cs)
