---
id: vdc-lores
name: "VDC lores (GoDot)"
also_known_as: ["VDCLores", "VDC1", "VDC2"]
kinds: ["raster"]
extensions: ["vdc", "vdc1", "vdc2"]
mime_types: []
platforms: ["Commodore 128"]
developers: ["Arndt Dettke"]
first_released: "2024"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples"]
---

# VDC lores (GoDot)

Colour pictures for the second video chip of the Commodore 128, the VDC, which normally shows 80 columns of text. The picture is 160 × 100 pixels in the 16 colours of that chip. GoDot writes them for a display program.

## How to recognise it

The file starts with the load address `80 3E` ($3E80) and is 8,002 bytes long. There is no signature.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `.VDC` | 160 × 100 pixels in one file | [GoDot: s_VDClowres.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/savers/s_VDClowres.a) |
| `.VDC1`, `.VDC2` | the setting "640×200": 320 × 100 pixels in two files, first the top half and then the bottom half | the same |

## What opens it

No program that turns these files into ordinary pictures was found. GoDot only writes them, and a display program for the Commodore 128 shows them.

## Documentation

- [GoDot: VDC lores saver](https://www.godot64.de/german/s_VDCLores.htm): sizes and use (in German)
- [GoDot: s_VDClowres.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/savers/s_VDClowres.a): the saver's source

## Samples

None recorded yet.

## Original software

- [GoDot](https://github.com/godot64/GoDot), with the saver

## Related formats

- [VBM (VDC BitMap)](../v/vbm-vdc-bitmap.md): bitmaps for the same chip

## Technical specification

After the load address come 8,000 bytes: lines from the top, pixels from the left, two pixels in a byte. The high half is the left pixel. The values are the VDC's own colour numbers, which differ from those of the computer's other video chip.

Only the colours are stored. The display program fills the bitmap itself, with the byte `0F` everywhere, so that the left half of each group of eight points shows one colour and the right half the other.

In the two files of the larger setting a line has 160 bytes, and each file has 50 lines.

## Open questions and notes

- GoDot's page describes the two files as shown next to each other; by the code of the saver they are the top and the bottom half.

## Sources

- [GoDot: VDC lores saver](https://www.godot64.de/german/s_VDCLores.htm)
- [GoDot: s_VDClowres.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/savers/s_VDClowres.a)
