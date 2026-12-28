---
id: elegoo-goo
name: "Elegoo GOO sliced model"
also_known_as: ["GOO", "PRZ"]
kinds: ["raster"]
extensions: ["goo", "prz"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Elegoo"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Elegoo GOO sliced model

A file for resin 3D printers by Elegoo: settings, two preview pictures and a grey picture for every layer. The maker has published the description. The ending `.prz` belongs to the same format on a printer by Phrozen, the Sonic Mini 8K S.

## How to recognise it

- At 4 the eight bytes `07 00 00 00 44 4C 50 00`. The last four are the text "DLP" and a zero byte.
- The four bytes before them are the version, as text. connorslade's and UVtools' files have "V3.0".

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools) | shows, repairs and converts files of resin printers; C# |
| [goo](https://github.com/connorslade/goo) | library in Rust for reading and writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Goo Format Spec V1.2](https://github.com/elegooofficial/GOO/blob/c587947681b5ce96f504a2d919bcc04660ccb976/Goo%20Format%20Spec%20V1.2.pdf): the maker's own description (PDF).
- [GooFile.cs](https://github.com/sn4k3/UVtools/blob/fbeb05e60e48680b9178d4b7be9667b53d3ec1c6/UVtools.Core/FileFormats/GooFile.cs) in UVtools.
- [goo.hexpat](https://github.com/connorslade/goo/blob/956f9f0b9b39097a9cb299a0fbbba42f7eff80c9/goo.hexpat): the layout for a hex editor, and [encoded_layer.rs](https://github.com/connorslade/goo/blob/956f9f0b9b39097a9cb299a0fbbba42f7eff80c9/src/encoded_layer.rs): the runs.

## Samples

None recorded yet.

## Original software

- [SatelLite](https://www.elegoo.com/en-gb/pages/satellite-3d-slicer), Elegoo's own free program that prepares models for its resin printers (not checked: the site refuses automated readers)

## Related formats

- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md), [Anycubic Photon Workshop slice file](../a/anycubic-photon-workshop.md), [Anycubic Photon Workshop archive (PWSZ)](../a/anycubic-pwsz.md): files with the same purpose.

## Technical specification

All numbers are big-endian. "Float" is a 32-bit floating-point number. Times are in seconds, heights in mm, speeds in mm per minute. The file has a header, the layers, and an end mark of eleven bytes: three zero bytes and the same eight bytes as at 4.

### Header, 195,477 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version, text |
| 4 | 8 | magic bytes |
| 12 | 32 | name of the slicer |
| 44 | 24 | version of the slicer |
| 68 | 24 | date and time, text |
| 92 | 32 | printer name |
| 124 | 32 | printer type |
| 156 | 32 | name of the resin profile |
| 188 | 6 | level of anti-aliasing, grey level, blur level: 16 bits each |
| 194 | 26912 | small preview, 116 by 116 pixels |
| 27106 | 2 | `0D 0A` |
| 27108 | 168200 | large preview, 290 by 290 pixels |
| 195308 | 2 | `0D 0A` |
| 195310 | 4 | number of layers |
| 195314 | 4 | width and height of a layer in pixels, 16 bits each |
| 195318 | 2 | mirrored in x, mirrored in y: one byte each |
| 195320 | 12 | size of the printing area x, y, z in mm, floats |
| 195332 | 4 | layer height, float |
| 195336 | 4 | exposure time, float |
| 195340 | 1 | kind of delay: 0 uses the time with the light off, 1 the waiting times |
| 195341 | 4 | time with the light off, float |
| 195345 | 12 | bottom layers: waiting time before lift, after lift, after moving back; floats |
| 195357 | 12 | the same for other layers |
| 195369 | 4 | exposure time of the bottom layers, float |
| 195373 | 4 | number of bottom layers |
| 195377 | 32 | height and speed: bottom lift, lift, bottom return, return; floats |
| 195409 | 32 | the same for the second stage of each movement |
| 195441 | 4 | light power of bottom layers and of other layers, 16 bits each, 0 to 255 |
| 195445 | 1 | 1 if every layer uses its own settings |
| 195446 | 4 | printing time |
| 195450 | 12 | resin: volume in mm³, mass in g, price; floats |
| 195462 | 8 | currency sign, text |
| 195470 | 4 | offset of the first layer |
| 195474 | 1 | range of grey: 0 for 0 to 15, 1 for 0 to 255 |
| 195475 | 2 | number of transition layers |

The previews have 16 bits per pixel: 5 bits red (highest), 6 green, 5 blue.

### Layer

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1: pause at this layer |
| 2 | 4 | height to which the printer lifts for the pause, float |
| 6 | 4 | height of the layer, float |
| 10 | 4 | exposure time, float |
| 14 | 4 | time with the light off, float |
| 18 | 12 | waiting time before lift, after lift, after moving back; floats |
| 30 | 32 | height and speed: lift, second lift, return, second return; floats |
| 62 | 2 | light power |
| 64 | 2 | `0D 0A` |
| 66 | 4 | size of the picture data, with the first byte and the checksum |
| 70 | … | byte 0x55, then the runs, then a checksum |
|  | 2 | `0D 0A` |

The checksum adds up the bytes of the runs, without the 0x55, and turns over all bits of the lowest eight.

### Runs

The top two bits of the first byte give the kind.

| Bits 7 and 6 | Kind |
|---|---|
| 00 | black |
| 01 | grey; the value is the next byte |
| 10 | difference to the run before |
| 11 | white (255) |

Kinds 00, 01 and 11: the low four bits are the lowest bits of the length. Bits 5 and 4 tell how many further bytes (0 to 3) hold the higher bits, highest byte first. With grey, the value comes before them. Example of the maker: `3F 55 56 57` is a black run of 0x555657F pixels.

Kind 10: the low four bits are the difference. Bit 5 set means that it is subtracted. Bit 4 set means that a byte with the length follows; otherwise the run has one pixel.

## Open questions and notes

- The maker's text gives 0x2FAB7 as an example for the offset of the first layer. The fields add up to 0x2FB95, and UVtools writes that number.
- UVtools calls the three waiting times "after cure, after lift, before cure". The meaning is the same.

## Sources

- [Goo Format Spec V1.2](https://github.com/elegooofficial/GOO/blob/c587947681b5ce96f504a2d919bcc04660ccb976/Goo%20Format%20Spec%20V1.2.pdf)
- [GooFile.cs](https://github.com/sn4k3/UVtools/blob/fbeb05e60e48680b9178d4b7be9667b53d3ec1c6/UVtools.Core/FileFormats/GooFile.cs)
- [goo.hexpat](https://github.com/connorslade/goo/blob/956f9f0b9b39097a9cb299a0fbbba42f7eff80c9/goo.hexpat)
- [encoded_layer.rs](https://github.com/connorslade/goo/blob/956f9f0b9b39097a9cb299a0fbbba42f7eff80c9/src/encoded_layer.rs)
